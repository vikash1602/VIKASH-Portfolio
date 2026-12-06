/* ===========================================================================
   FOLIO client controller — one shared conversation state, two interfaces.
   Every [data-chat-root] (floating widget + dedicated section) renders the
   same message list from memory; nothing is persisted beyond the session.
   The browser only ever calls POST /api/chat — no keys, no provider calls.
   ======================================================================== */

import { SUGGESTED_QUESTIONS, WELCOME_MESSAGE } from '../data/chatbotKnowledge';

declare global {
  interface Window {
    __folioReady?: boolean;
  }
}

interface Msg {
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
}

const MAX_MESSAGE_CHARS = 800;
const MAX_HISTORY_TURN_MESSAGES = 12; // last 6 turns

const state = {
  messages: [] as Msg[],
  busy: false,
  failedUserMessage: null as string | null,
};

const roots = new Set<HTMLElement>();

/* ------------------------- tiny safe markdown ----------------------------- */

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const safeUrl = (url: string): string | null => {
  try {
    const u = new URL(url, location.origin);
    if (['http:', 'https:', 'mailto:'].includes(u.protocol)) return u.toString();
    return null;
  } catch {
    return null;
  }
};

function renderInline(text: string): string {
  let out = escapeHtml(text);
  // [label](url) — only safe protocols survive
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, url: string) => {
    const safe = safeUrl(url);
    return safe
      ? `<a href="${safe}" target="_blank" rel="noopener noreferrer" class="underline decoration-2 underline-offset-2">${label}</a>`
      : label;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // italic — single asterisks only (underscore italics would mangle snake_case
  // like min_neighbors), applied after bold so ***bold-italic*** degrades sanely
  out = out.replace(/(^|[\s(>])\*(?!\s)([^*]+?)\*(?!\*)/g, '$1<em>$2</em>');
  out = out.replace(/`([^`]+)`/g, '<code class="bg-black/10 px-1 rounded-none">$1</code>');
  // <https://…> autolinks
  out = out.replace(/&lt;(https?:\/\/[^&\s]+)&gt;/g, (_, url: string) => {
    const safe = safeUrl(url);
    return safe
      ? `<a href="${safe}" target="_blank" rel="noopener noreferrer" class="underline decoration-2 underline-offset-2 break-all">${safe.replace(/^https?:\/\//, '')}</a>`
      : _;
  });
  // bare URLs
  out = out.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, (_, pre: string, url: string) => {
    const safe = safeUrl(url);
    return safe
      ? `${pre}<a href="${safe}" target="_blank" rel="noopener noreferrer" class="underline decoration-2 underline-offset-2 break-all">${url.replace(/^https?:\/\//, '')}</a>`
      : `${pre}${url}`;
  });
  return out;
}

/** Blocks: paragraphs, lists, simple tables and fenced code. No raw HTML ever passes. */
function renderMarkdown(text: string): string {
  const lines = text.split(/\r?\n/);
  const html: string[] = [];
  let list: { type: 'ul' | 'ol'; items: string[] } | null = null;
  let table: { header: string[]; rows: string[][] } | null = null;
  let code: string[] | null = null;

  const flushList = () => {
    if (list) {
      const tag = list.type;
      html.push(`<${tag} class="${tag === 'ul' ? 'list-disc' : 'list-decimal'} pl-5 space-y-1">${list.items.map((i) => `<li>${renderInline(i)}</li>`).join('')}</${tag}>`);
      list = null;
    }
  };

  const flushTable = () => {
    if (table) {
      const cell = (t: string, tag: 'td' | 'th') =>
        `<${tag} class="border border-neo-black/30 px-2 py-1 text-left">${renderInline(t)}</${tag}>`;
      html.push(
        `<div class="overflow-x-auto"><table class="w-full border-collapse border-2 border-neo-black/30 text-xs">` +
          `<thead><tr>${table.header.map((h) => cell(h, 'th')).join('')}</tr></thead>` +
          `<tbody>${table.rows.map((row) => `<tr>${row.map((c) => cell(c, 'td')).join('')}</tr>`).join('')}</tbody>` +
          `</table></div>`,
      );
      table = null;
    }
  };

  const flushCode = () => {
    if (code) {
      html.push(
        `<pre class="overflow-x-auto border-2 border-neo-black bg-neo-black p-3 font-mono text-xs leading-relaxed text-neo-green"><code>${escapeHtml(code.join('\n'))}</code></pre>`,
      );
      code = null;
    }
  };

  const splitRow = (line: string): string[] =>
    line
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((c) => c.trim());

  for (const line of lines) {
    // Fenced code block: accumulate verbatim (escaped at render).
    if (/^\s*```/.test(line)) {
      if (code) flushCode();
      else {
        flushList();
        flushTable();
        code = [];
      }
      continue;
    }
    if (code) {
      code.push(line);
      continue;
    }

    const bullet = /^\s*[-*]\s+(.+)$/.exec(line);
    const numbered = /^\s*\d+[.)]\s+(.*)$/.exec(line);
    const heading = /^(#{1,6})\s+(.+)$/.exec(line);
    const isHorizontalRule = /^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line);
    const isTableRow = /^\s*\|.*\|\s*$/.test(line);
    const isTableDivider = /^\s*\|[\s:|-]+\|\s*$/.test(line);

    if (isTableRow && !isTableDivider) {
      flushList();
      const cells = splitRow(line);
      if (!table) table = { header: cells, rows: [] };
      else table.rows.push(cells);
    } else if (isTableDivider) {
      // separator between header and body — nothing to emit
    } else if (isHorizontalRule) {
      flushList();
      flushTable();
      html.push('<hr class="my-2 border-0 border-t-2 border-neo-black/30" />');
    } else if (heading) {
      // Markdown headings render as styled display-font lines (kept as <p> so
      // bubble headings never pollute the document's heading outline).
      flushList();
      flushTable();
      const level = heading[1].length;
      const size = level <= 2 ? 'text-base' : 'text-sm';
      html.push(
        `<p class="mt-3 mb-1 font-display ${size} font-bold uppercase tracking-wide">${renderInline(heading[2])}</p>`,
      );
    } else if (bullet) {
      flushTable();
      if (!list || list.type !== 'ul') {
        flushList();
        list = { type: 'ul', items: [] };
      }
      list.items.push(bullet[1]);
    } else if (numbered) {
      flushTable();
      if (!list || list.type !== 'ol') {
        flushList();
        list = { type: 'ol', items: [] };
      }
      list.items.push(numbered[1]);
    } else if (line.trim() === '') {
      flushList();
      flushTable();
    } else {
      flushList();
      flushTable();
      html.push(`<p>${renderInline(line)}</p>`);
    }
  }
  flushList();
  flushTable();
  flushCode();
  return html.join('');
}

/* --------------------------- mascot mood bridge --------------------------- */

type Mood = 'idle' | 'thinking' | 'talking' | 'happy' | 'error';
let moodTimer: ReturnType<typeof setTimeout> | undefined;

/** Push a mood to every mounted FOLIO-01 mascot (src/components/FolioMascot.astro). */
function setMood(mood: Mood, revertAfterMs?: number) {
  clearTimeout(moodTimer);
  document.querySelectorAll<HTMLElement>('[data-folio-mascot]').forEach((el) => {
    el.dataset.mood = mood;
  });
  if (revertAfterMs) {
    moodTimer = setTimeout(() => setMood('idle'), revertAfterMs);
  }
}

/* ------------------------------- rendering -------------------------------- */

/** Bottom-follow threshold: scrolling further up than this pauses auto-scroll. */
const BOTTOM_THRESHOLD = 72;
/** Per-log auto-scroll intent — true while the visitor is following the bottom. */
const followState = new WeakMap<HTMLElement, boolean>();

function isNearBottom(el: HTMLElement): boolean {
  return el.scrollHeight - el.scrollTop - el.clientHeight < BOTTOM_THRESHOLD;
}

/**
 * Scrolls every mounted conversation viewport to its latest message — but only
 * the message viewport (never the page), and only while the visitor is
 * following the bottom. Double-rAF covers render-time layout; a short bounded
 * settle window covers LATE reflows (web-font swap, tables, images) that grow
 * the content after the first scroll. No timers outlive the window.
 */
/**
 * Pins a conversation viewport to its latest message — only the message
 * viewport, never the page. Each mounted viewport keeps its own follow state,
 * so one interface's scroll never moves the other or the website behind it.
 * Double-rAF covers render-time layout; a short bounded settle window covers
 * LATE reflows (web-font swap, tables, images) that grow the content after
 * the first scroll. No timers outlive the window.
 *
 * Passing `target` pins only that interface (used by render()); omitting it
 * pins every mounted interface (used for global events: open, fonts, resize).
 */
let settleTimer: ReturnType<typeof setTimeout> | undefined;
let settleTargets: HTMLElement[] = [];

function scrollConversationToBottom(target?: HTMLElement) {
  const pin = (el: HTMLElement) => {
    if (followState.get(el) ?? true) el.scrollTop = el.scrollHeight;
  };
  const collect = (): HTMLElement[] => {
    if (target) {
      const log = target.querySelector<HTMLElement>('[data-chat-log]');
      return log ? [log] : [];
    }
    const logs: HTMLElement[] = [];
    for (const root of roots) {
      const log = root.querySelector<HTMLElement>('[data-chat-log]');
      if (log) logs.push(log);
    }
    return logs;
  };

  const logs = collect();
  if (!logs.length) return;
  // Double-rAF: first pass after layout, second after any late style effects.
  requestAnimationFrame(() => {
    for (const el of logs) pin(el);
    requestAnimationFrame(() => {
      for (const el of logs) pin(el);
    });
  });

  // Bounded settle window: re-pin while late reflows (font swap, tables) grow
  // the content. Skips viewports the visitor has scrolled away from.
  settleTargets = logs;
  clearTimeout(settleTimer);
  let ticks = 0;
  const settle = () => {
    settleTargets = settleTargets.filter((el) => el.isConnected);
    for (const el of settleTargets) pin(el);
    if (++ticks < 12 && settleTargets.length) settleTimer = setTimeout(settle, 120);
    else settleTargets = [];
  };
  settle();
}

function bubbleFor(msg: Msg): string {
  if (msg.role === 'user') {
    return `<div class="flex justify-end"><div class="max-w-[85%] border-2 border-neo-black bg-neo-black px-3 py-2 text-sm text-white whitespace-pre-wrap break-words">${escapeHtml(msg.content)}</div></div>`;
  }
  const base = 'max-w-[90%] border-2 border-neo-black bg-white px-3 py-2 text-sm space-y-2 break-words';
  if (msg.isError) {
    return `<div class="flex justify-start"><div class="${base} border-neo-red bg-white text-neo-red" role="status">${renderMarkdown(msg.content)}${
      state.failedUserMessage
        ? `<button type="button" class="chat-retry sticker mt-1 bg-neo-yellow px-2 py-1 text-xs font-bold" data-chat-retry>RETRY_MSG</button>`
        : ''
    }</div></div>`;
  }
  return `<div class="flex justify-start"><div class="${base}">${renderMarkdown(msg.content)}</div></div>`;
}

function render(root: HTMLElement) {
  const log = root.querySelector<HTMLElement>('[data-chat-log]');
  if (!log) return;
  const typing = state.busy
    ? `<div class="flex justify-start"><div class="chat-typing border-2 border-neo-black bg-white px-3 py-3" aria-label="Folio is typing"><span></span><span></span><span></span></div></div>`
    : '';
  log.innerHTML = state.messages.map(bubbleFor).join('') + typing;
  // Pin only THIS viewport: the other interface keeps its own scroll position.
  scrollConversationToBottom(root);

  const send = root.querySelector<HTMLButtonElement>('[data-chat-send]');
  if (send) send.disabled = state.busy;
  const input = root.querySelector<HTMLTextAreaElement>('[data-chat-input]');
  if (input) input.disabled = state.busy;
}

function renderAll() {
  for (const root of roots) render(root);
}

/* ------------------------------- the API ---------------------------------- */

async function ask(text: string) {
  if (state.busy || !text.trim()) return;
  state.failedUserMessage = null;
  state.messages.push({ role: 'user', content: text.trim().slice(0, MAX_MESSAGE_CHARS) });
  state.busy = true;
  setMood('thinking');
  renderAll();

  const history = state.messages
    .filter((m) => !m.isError)
    .slice(-MAX_HISTORY_TURN_MESSAGES - 1, -1)
    .map((m) => ({ role: m.role, content: m.content }));

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text.trim().slice(0, MAX_MESSAGE_CHARS), history }),
    });

    // The body may be JSON (our API) or an HTML error page (static host 404,
    // platform crash page) — never let a parse failure become a fake
    // "network glitch".
    let data: { reply?: string; error?: string } | null = null;
    let parseFailed = false;
    try {
      data = (await res.json()) as { reply?: string; error?: string };
    } catch {
      parseFailed = true;
    }

    if (res.ok && data?.reply) {
      state.messages.push({ role: 'assistant', content: data.reply });
      setMood('talking', 2600); // mouth animates while the answer renders
    } else {
      state.failedUserMessage = text.trim();
      state.messages.push({
        role: 'assistant',
        isError: true,
        content:
          data?.error ??
          (res.status === 404
            ? 'Folio’s backend is not available on this deployment — the API route is missing.'
            : res.status === 401 || res.status === 403
              ? 'Folio’s backend rejected the request (auth configuration issue).'
              : res.status >= 500
                ? 'The Folio server hit an internal error — please try again in a moment.'
                : parseFailed
                  ? 'Folio received an unreadable response from the server — please try again.'
                  : 'Folio could not answer right now — please try again.'),
      });
      setMood('error'); // stays concerned until the next send
    }
  } catch {
    // Only a genuine fetch-layer failure (DNS, offline, aborted connection)
    // lands here — an HTTP error response never does.
    state.failedUserMessage = text.trim();
    state.messages.push({
      role: 'assistant',
      isError: true,
      content: 'Network glitch — Folio could not reach the server. Check your connection and retry.',
    });
    setMood('error');
  } finally {
    state.busy = false;
    renderAll();
  }
}

/* ------------------------------- mounting --------------------------------- */

function mount(root: HTMLElement) {
  roots.add(root);

  // Seed the shared welcome once (local — never an API call).
  if (state.messages.length === 0) {
    state.messages.push({ role: 'assistant', content: WELCOME_MESSAGE });
  }

  const log = root.querySelector<HTMLElement>('[data-chat-log]')!;
  const form = root.querySelector<HTMLFormElement>('[data-chat-form]')!;
  const input = root.querySelector<HTMLTextAreaElement>('[data-chat-input]')!;
  const send = root.querySelector<HTMLButtonElement>('[data-chat-send]')!;
  const clear = root.querySelector<HTMLButtonElement>('[data-chat-clear]')!;
  const count = root.querySelector<HTMLElement>('[data-chat-count]')!;

  // Manual scrolling: scrolling up pauses bottom-follow; returning to the
  // bottom (or sending a new question) resumes it. Passive + per-log only.
  log.addEventListener(
    'scroll',
    () => {
      followState.set(log, isNearBottom(log));
    },
    { passive: true },
  );

  // Re-pin the bottom when the viewport box itself changes (mobile keyboard,
  // panel resize) while the visitor is following. Fires only on real box
  // changes, so it is cheap.
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => scrollConversationToBottom(root)).observe(log);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value;
    if (!text.trim() || state.busy) return;
    input.value = '';
    updateCount();
    input.focus();
    // A new question always re-engages bottom-follow and shows the message.
    for (const root of roots) {
      const l = root.querySelector<HTMLElement>('[data-chat-log]');
      if (l) followState.set(l, true);
    }
    void ask(text);
  });

  // Enter sends; Shift+Enter adds a newline.
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  const updateCount = () => {
    count.textContent = `${input.value.length}/${MAX_MESSAGE_CHARS}`;
  };
  input.addEventListener('input', () => {
    updateCount();
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 96)}px`;
  });

  clear.addEventListener('click', () => {
    state.messages = [{ role: 'assistant', content: WELCOME_MESSAGE }];
    state.failedUserMessage = null;
    state.busy = false;
    setMood('happy', 1800); // a little bounce before returning to idle
    for (const root of roots) {
      const l = root.querySelector<HTMLElement>('[data-chat-log]');
      if (l) followState.set(l, true);
    }
    renderAll();
  });

  // Suggested questions (server-rendered chips) + delegated retry buttons.
  root.addEventListener('click', (e) => {
    const chip = (e.target as HTMLElement).closest<HTMLElement>('[data-chat-chip]');
    if (chip && !state.busy) {
      followState.set(log, true);
      void ask(chip.textContent ?? '');
      return;
    }
    const retry = (e.target as HTMLElement).closest<HTMLElement>('[data-chat-retry]');
    if (retry && state.failedUserMessage) {
      const msg = state.failedUserMessage;
      // drop the error bubble, resend
      const lastErr = [...state.messages].reverse().find((m) => m.isError);
      if (lastErr) state.messages.splice(state.messages.indexOf(lastErr), 1);
      followState.set(log, true);
      void ask(msg);
    }
  });

  render(root);
}

export function initChatbot() {
  // Guard against double execution (dev HMR can re-run this module without a
  // fresh DOM), which would bind every listener twice.
  if ((window as Window & { __folioInit?: boolean }).__folioInit) return;
  (window as Window & { __folioInit?: boolean }).__folioInit = true;

  document.querySelectorAll<HTMLElement>('[data-chat-root]').forEach(mount);

  // First visit: let Folio-01 introduce himself once (desktop + mobile),
  // then settle back into his idle float.
  if (document.fonts?.ready) {
    // Late web-font swap reflows every bubble — re-pin once fonts settle.
    document.fonts.ready.then(() => scrollConversationToBottom()).catch(() => {});
  }

  setTimeout(() => {
    const mascot = document.querySelector<HTMLElement>('[data-folio-mascot]');
    if (!mascot || sessionStorage.getItem('folio-introduced')) return;
    sessionStorage.setItem('folio-introduced', '1');
    mascot.dataset.autoBubble = '1';
    setMood('happy', 1500);
    setTimeout(() => {
      mascot.dataset.autoBubble = '0';
    }, 4600);
  }, 2600);

  // Floating widget open/close (shared with the always-visible section).
  const launcher = document.getElementById('chat-launcher');
  const panel = document.getElementById('chat-panel');
  if (launcher && panel) {
    window.__folioReady = true;
    // Honour a click that happened before the module was ready.
    if (launcher.hasAttribute('data-pending-open')) {
      launcher.removeAttribute('data-pending-open');
      if (panel.hidden) {
        panel.hidden = false;
        panel.classList.remove('hidden');
        panel.classList.add('is-open');
        launcher.setAttribute('aria-expanded', 'true');
        setTimeout(() => panel.querySelector<HTMLTextAreaElement>('[data-chat-input]')?.focus(), 0);
      }
    }
    const setOpen = (open: boolean) => {
      // The panel starts with the `hidden` HTML attribute — toggle it (and the
      // utility class) together so the UA stylesheet never keeps it invisible.
      panel.hidden = !open;
      panel.classList.toggle('hidden', !open);
      panel.classList.toggle('is-open', open); // "opening his workspace" pop
      launcher.setAttribute('aria-expanded', String(open));
      if (open) {
        // Opening the panel always shows the latest conversation.
        for (const root of roots) {
          const l = root.querySelector<HTMLElement>('[data-chat-log]');
          if (l) followState.set(l, true);
        }
        panel.querySelector<HTMLTextAreaElement>('[data-chat-input]')?.focus();
        renderAll();
      } else {
        launcher.focus();
      }
    };
    launcher.addEventListener('click', () => {
      // The panel carries the `hidden` HTML attribute — read it, not the class.
      setOpen(panel.hidden);
    });
    panel.querySelector<HTMLElement>('[data-chat-close]')?.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.classList.contains('hidden')) setOpen(false);
    });
  }
}

initChatbot();

export {};
