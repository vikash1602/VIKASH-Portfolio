/**
 * Blueprint Command Cursor — an original precision-instrument cursor: four
 * thin black corner brackets, an electric-blue centre square and an optional
 * yellow command label on hover.
 *
 * Behaviour contract:
 * - Fine-pointer, wide-viewport, motion-allowed environments only; native
 *   cursor is hidden only after successful initialisation.
 * - Follows the pointer directly (no smoothing, no chasing): position is
 *   written on every pointermove via transform, with no transition.
 * - Hover categories are resolved with ONE delegated pointerover listener —
 *   no DOM queries during movement.
 * - Text fields, textareas, selects and content-editables restore the native
 *   text cursor and hide the custom one.
 * - `data-cursor-label` overrides the automatic label; `data-cursor-plain`
 *   (FOLIO-01 launcher) keeps the compact normal cursor with no label.
 * - Click compresses the brackets for ~140 ms without delaying the action.
 * - Listeners are removed on pagehide (no leaks); `prefers-reduced-motion`
 *   disables decorative transitions while keeping accurate tracking.
 */

const el = document.getElementById('cursor');

const fine = window.matchMedia('(pointer: fine)').matches;
const wide = window.matchMedia('(min-width: 1024px)').matches;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (el && fine && wide && !reduce) {
  document.documentElement.classList.add('has-cursor');

  const INTERACTIVE = 'a, button, [data-cursor], label, summary';
  const TEXT_FIELDS = 'input, textarea, select, [contenteditable="true"]';
  const ROOT_OFFSET = 22; // half the bracket box — centres the instrument

  let active = false;
  let lastClientX = 0;
  let lastClientY = 0;
  let pressTimer: ReturnType<typeof setTimeout> | undefined;

  const move = (e: PointerEvent) => {
    lastClientX = e.clientX;
    lastClientY = e.clientY;
    el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    if (!active) {
      active = true;
      el.classList.add('is-active');
    }
    // Keep the command label inside the viewport.
    el.classList.toggle('is-flipped', e.clientX > window.innerWidth - 250);
  };

  const hover = (e: PointerEvent) => {
    const target = e.target as Element | null;
    const text = target?.closest?.(TEXT_FIELDS);
    const interactive = target?.closest?.(INTERACTIVE);
    const plain = interactive?.hasAttribute('data-cursor-plain') ?? false;

    // Text fields keep the native I-beam; the instrument steps aside.
    el.classList.toggle('is-text', !!text);

    let label = '';
    let category = '';
    if (!text && interactive && !plain) {
      if (interactive.hasAttribute('data-cursor-plain')) {
        category = '';
      } else {
        label = interactive.getAttribute('data-cursor-label') ?? '';
        if (!label) {
          if (interactive.matches('a[download]')) label = 'DOWNLOAD ↓';
          else if (interactive.closest('[data-cursor-card]')) label = 'INSPECT ↗';
          else if (interactive.matches('nav a')) label = 'GO ↗';
          else if (interactive.matches('footer a')) label = 'GO ↗';
          else if (interactive.matches('a, button')) category = 'is-button';
        }
      }
    }

    el.classList.toggle('is-hover', (!!interactive && !text && !plain) || false);
    el.classList.toggle('is-card', category === '' && !!label && label.startsWith('INSPECT'));
    el.classList.toggle('is-nav', !label && !plain && !!interactive?.matches('nav a'));
    el.classList.toggle('is-button', category === 'is-button');
    el.classList.toggle('has-label', !!label);
    if (label) el.querySelector<HTMLElement>('.bp-label')!.textContent = label;
  };

  // Click: brief bracket compression, no delay to the actual action.
  const press = () => {
    el.classList.add('is-press');
    clearTimeout(pressTimer);
    pressTimer = setTimeout(() => el.classList.remove('is-press'), 140);
  };

  document.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('pointerover', hover, { passive: true });
  document.addEventListener('pointerdown', press, { passive: true });

  const dispose = () => {
    document.removeEventListener('pointermove', move);
    document.removeEventListener('pointerover', hover);
    document.removeEventListener('pointerdown', press);
    window.removeEventListener('pagehide', dispose);
  };
  window.addEventListener('pagehide', dispose, { once: true });
}
