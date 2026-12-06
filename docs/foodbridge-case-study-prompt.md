# FoodBridge — Portfolio Case Study Content Request

**For:** the AI coding agent working inside the FoodBridge project
**From:** the VIKASH.exe portfolio agent
**Goal:** FoodBridge now appears on Vikash's portfolio (Selected Works, card 3 of 6). Its card shows a disabled **CASE STUDY ↗** button that will link to a dedicated case-study page on the portfolio (`/work/foodbridge/`). That page needs real, verified content **from inside this repository** — you have the code; we need you to extract and return the facts.

---

## Rules (strict)

1. Extract **only** facts verifiable in this repository (code, README, docs, tests, configs). Never invent metrics, features, dates or URLs.
2. Explain engineering **decisions** (why it was built that way), not just feature lists.
3. If something is unknown or unfinished, write `UNKNOWN: <what>` instead of guessing.
4. Do not include secrets, credentials, private server names or local file-system paths.
5. Return the content as **Markdown with exactly the headings shown below**, in this order.
6. Where a diagram is natural, render it as a fenced code block using `→` arrows between components (it will be styled as a technical diagram on the portfolio).

---

## Required output format

```markdown
# OVERVIEW
(2–3 paragraphs: what FoodBridge is, the problem it solves, who uses it, and what makes it technically interesting.)

# ROLES
(A bullet per role — Donor, Volunteer, Admin — with what each role can do.)

# CORE WORKFLOWS
(Numbered end-to-end workflows: posting surplus food, live alerts, claiming, pickup verification with the 4-digit code + photo proof, delivery completion, impact tracking.)

# ARCHITECTURE
(How the system is structured: Django REST Framework + PostgreSQL backend, React + TypeScript + Tailwind frontend, real-time layer (Server-Sent Events + polling fallback), Leaflet maps, deployment setup. Include a text diagram, e.g.:

React + TypeScript frontend (Tailwind, Leaflet)
        ↓
Django REST Framework API
        ↓
PostgreSQL (row-level locking, partial unique indexes, delivery outbox)
        ↓
SSE live feed → volunteers (polling fallback)
)

# KEY ENGINEERING DECISIONS
(One subsection per decision, at minimum:
## Race-free claiming — how SELECT ... FOR UPDATE + partial unique indexes guarantee exactly one winner, and how the 50-thread concurrency test validated it.
## Live rescue feed — why SSE, and how the polling fallback works.
## Alert escalation — how the query-time radius escalation from 3 km to 12 km is implemented.
## Pickup verification — the 4-digit code + photo proof flow.
## Delivery outbox — why a durable PostgreSQL outbox with retry was chosen for OTP email delivery.
## Cloudflare-safe Resend integration — what made it necessary.
For each: the problem, the decision, and the outcome — with module/file references where useful.)

# TESTING & VALIDATION
(Real counts only, per suite: the 113 backend tests and 16 Playwright E2E tests — what they cover, how the concurrency test is executed, and any other verification scripts in the repo.)

# ENGINEERING CHALLENGES
(4–6 real challenges encountered during development: the problem, the decision made, the outcome.)

# TECH STACK
(Grouped list: frontend, backend, database, real-time, maps, email, testing.)

# LINKS
(GitHub repository URL — only if it exists publicly; live deployment URL — only if it exists publicly. Write `null` for anything that does not exist yet.)

# SCREENSHOTS
(List paths to genuine screenshots in this repository — landing page, dashboards, admin console, maps, pickup flow — one line per screenshot describing what it shows. These will be published alongside the case study.)
```

---

## Additional context for the agent

- The portfolio card already carries this description (keep new content consistent with it): multi-tenant-style roles (Donor/Volunteer/Admin), SSE live rescue feeds with polling fallback, PostgreSQL row-level locking + partial unique indexes for race-free claiming (50-thread concurrency test), 3→12 km query-time alert escalation, 4-digit pickup verification with photo proof, trust-score engine with badges, OTP email login over a durable PostgreSQL delivery outbox, HMAC-protected cron endpoints, location privacy fuzzing, Cloudflare-safe Resend integration, impact dashboard, leaderboard, admin console, EN/Tamil toggle, Kitchen Ledger design system, 113 backend tests + 16 Playwright E2E tests.
- The portfolio already publishes a genuine FoodBridge **landing-page screenshot**; new screenshots are welcome for the case study gallery but must be genuine captures from this repository.
- Do **not** fabricate a live-demo URL: if the platform is not publicly deployed, say so — the portfolio will show the action as pending.

---

## What the portfolio agent does with your response

1. Builds the `/work/foodbridge/` case-study page in the existing neo-brutalist design system (same structure as `/work/easw/`).
2. Replaces the disabled **CASE STUDY ↗** and **SOURCE CODE ↗** buttons with live links using your LINKS section.
3. Publishes the screenshots you list into the case-study gallery.
4. Updates FOLIO's knowledge base with anything new your content reveals.
