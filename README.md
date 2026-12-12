# Hostinger Redesign — rebuilt for 2026

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?logo=playwright&logoColor=white)

A one-page web-hosting landing page ("savings to set your website in motion") rebuilt from a
2022 codefest concept clone. Same pitch — plans, domains, features, control panel,
testimonials, money-back guarantee — now actually working: a real pricing toggle, a domain
search that answers, an accessible checkout dialog, and **zero hot-linked assets** (every
image and video in the original is dead).

> Concept/demo only. Not affiliated with Hostinger. No payments are taken and no domains are
> registered — anything that looks like checkout or availability says so in the UI.

## Experiment

> **One-shot autonomous rebuild.** Executing model: **`opencode/muse-ember-1.1-free`**
> (Muse Ember 1.1 Free). The model explored the original repo → ran it and verified its
> failures → captured BEFORE screenshots → redesigned and rebuilt it → wrote and ran
> Playwright tests against the production build → screenshotted the result → committed and
> pushed. A human gave the brief and reviewed the result. No paid/default model was used for
> any unattended step.

## Before / After

### Before (2022 original, running locally on Next.js 12)

![Before — desktop](docs/before-desktop.png)

*The original at 1440×900. Honest caption: the hero illustration is a hot-linked SVG from a
third-party GitHub Pages site. Below the fold it's worse — verified with Playwright:*

- **9 of 15 images broken** (`naturalWidth: 0`): `cdn.rareblocks.xyz` no longer resolves in DNS,
  and one `assets.hostinger.com` SVG 404s.
- **All 5 videos dead** (`readyState: 0`, HTTP 404 / `ERR_BLOCKED_BY_ORB`) — the five
  `Vedio1–5.js` autoplay blocks render as empty space.
- **33 of 35 links have no `href`** (`<a>` used as buttons), **8 `<h1>` elements**, four
  duplicate `<meta name="description">` tags, empty/`/` alt text everywhere.
- The pricing switch is decorative (prices never change); the domain form submits to `#`
  and never answers; mobile hero art slides *under* the fixed nav.
- Testimonials contain placeholder nonsense quotes; "Buissnes", "Guranty", "complely" typos.

![Before — mobile](docs/before-mobile.png)

*Mobile at 390×844: the fixed navbar overlaps the hero illustration, and the broken
logo/video sections below are blank.*

### After (this rebuild)

![After — desktop](docs/after-desktop.png)

![After — mobile](docs/after-mobile.png)

### Standout features

| Pricing toggle that works (persisted) | Domain search with honest demo-seed labelling |
|---|---|
| ![Pricing](docs/after-desktop-pricing.png) | ![Domain search](docs/after-desktop-domain.png) |

| Accessible checkout dialog (focus, Esc, validation) |
|---|
| ![Checkout dialog](docs/after-desktop-dialog.png) |

## Run it

```bash
git clone https://github.com/abdtriedcoding/hostinger-redesign
cd hostinger-redesign
npm install
npm run dev        # http://localhost:3000
```

Production + checks:

```bash
npm run build
npm run start       # production server
npm run lint        # ESLint 9 (flat config)
npm run typecheck   # tsc --noEmit
npm run test:e2e    # Playwright against the production build (desktop + mobile)
```

Optional env vars (see [`.env.example`](.env.example)) — none are required:

- `NEXT_PUBLIC_SITE_URL` — base URL for metadata/OG tags.
- `DOMAIN_REGISTRAR_API_KEY` — if set, `/api/domain` says a key is configured; the checker
  is still the deterministic demo-seed in this rebuild (no live registrar calls).

## Architecture

```
app/
  layout.tsx            Metadata/SEO, skip-link, global CSS
  page.tsx              Composes the sections below
  globals.css           Tailwind v4 theme, focus-visible, reduced-motion, skeletons
  api/domain/route.ts   GET ?q=name → validated demo-seed availability (400 on bad input)
  api/plans/route.ts    GET → plan catalogue (single source of truth in lib/plans.ts)
  api/hello/route.ts    Legacy compat: keeps { name: "John Doe" } + adds plan endpoints
components/
  Navbar.tsx            Anchor nav, aria-expanded mobile menu
  Hero.tsx              Single <h1>, price, stats band
  DashboardMock.tsx     CSS control-panel mock (replaces dead hot-linked screenshot/videos)
  DomainSearch.tsx      Loading skeletons, error state, recent searches (localStorage)
  Pricing.tsx           Working monthly/yearly switch (persisted), plan cards
  CheckoutDialog.tsx    Accessible modal: period radio, email validation, demo success ref
  Sections.tsx          All-in-one, features, control panel, stat rows, testimonials
                        carousel, guarantee, FAQ accordion, included-features list
  Footer.tsx            Real anchor links only
lib/
  plans.ts              Plan data + INR formatting (shared by UI and API)
  domain.ts             Deterministic seeded checker, validation, reserved names
e2e/rebuild.spec.ts     Playwright: zero-console-error render, toggle persistence,
                        domain search + errors, dialog, legacy redirects, API validation,
                        carousel/FAQ, mobile menu — desktop + mobile projects
```

Key decisions:

- **Moved to the repo root.** The original lived in a nested `redesign/` folder (root had no
  `package.json`, so a fresh clone couldn't even `npm install` from the top). The rebuild is a
  root-level Next.js 16 App Router + TypeScript app; the old folder is removed in git history,
  not rewritten.
- **No external assets at all.** Dead `rareblocks`/`assets.hostinger.com` hot-links are replaced
  by a CSS dashboard mock and stat cards. The app renders identically offline.
- **Honest fallback for domain search.** The original form did nothing. `/api/domain` runs a
  deterministic seeded checker server-side and the UI labels it `demo-seed` — same name always
  gives the same answer, reserved names (e.g. `google`) are taken, short names price as premium.
- **Persistence where it helps:** billing period and recent domain searches live in
  `localStorage` (via `useSyncExternalStore`, SSR-safe) and survive reloads.
- **Legacy redirects:** `/guranty`, `/vedio1`–`/vedio5`, `/buissnes`, `/pricingsection`,
  `/domain(s)`, etc. permanently redirect to the modern section anchors (`next.config.ts`).

## What changed

| Area | Before (2022) | Now |
|---|---|---|
| Location / stack | Nested `redesign/`, Next 12.3, JS, Tailwind 3, AOS | Repo root, Next 16.5, TS, Tailwind v4, React 19 |
| Images/videos | 9 broken images, 5 dead autoplay videos | CSS dashboard mock + stat cards; zero external requests |
| Domain search | Form posts to `#`, never answers | Server API + skeletons + error/empty states + recent searches, labelled demo-seed |
| Pricing toggle | Decorative switch, static prices | Working switch, totals update, persisted |
| Checkout | Dead `<a>` "buttons" (33/35 links href-less) | Accessible dialog with validation + demo confirmation |
| Testimonials | Placeholder nonsense quotes, dead prev/next | Real copy, working carousel with dots + live region |
| Accessibility | 8× `<h1>`, empty alt, no focus styles, unlabelled controls | One `<h1>`, semantic landmarks, skip link, focus-visible, labels, `prefers-reduced-motion` |
| SEO | Title "Hostinger", 4 duplicate descriptions | Metadata API, OG tags, single description |
| Tests | None | 17 Playwright tests passing (+1 skipped by design) on desktop + mobile, prod build |
| Spelling | Guranty, Vedio1–5, Buissnes, complely | Fixed (old URLs still redirect) |

## Limitations

- **Demo data only.** Domain availability is seeded, checkout creates no account and charges
  nothing. A production version needs a registrar API key (server-side, see `.env.example`)
  and a real payment provider.
- Prices (₹149/₹249/mo yearly) are carried over from the original's marketing copy, not
  verified against Hostinger's current pricing — treat them as design content.
- Testimonial names/quotes are illustrative copy written for this rebuild, not collected reviews.
- The repo still publishes the original's history (including its old hot-links) — intentional:
  the rebuild sits on top of the original commits rather than rewriting them.
- No analytics, i18n, or CMS; it's a single polished landing page, deliberately.

## Verification (this rebuild)

- `npm run build` — clean (Next 16.5.1, Turbopack).
- `npm run lint` — clean. `npm run typecheck` — clean.
- `npm run test:e2e` — **17 passed, 1 skipped** (the mobile-menu test skips on the desktop
  project by design) across desktop (1440×900) and mobile (Pixel 7, 390×844) projects,
  against the production build — including a zero-console-error render assertion.
- BEFORE/AFTER screenshots in [`docs/`](docs/) were captured with Playwright from the actual
  running original (Next 12 dev server) and the rebuilt production build, at identical
  viewports.
