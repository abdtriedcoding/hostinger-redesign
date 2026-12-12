# Hostinger Redesign — put your name on the map

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?logo=playwright&logoColor=white)

A web-hosting landing page completely redrawn around one idea: **hosting is having an
address**. Your domain is a plot on a map — type a name into the hero, watch the pin drop
on a parcel, and read the answer as a land-registry entry. Plans are a ledger, features
are a map legend, the control panel is a blueprint sheet, and the guarantee is a rubber stamp.

> Concept/demo only. Not affiliated with Hostinger. No payments are taken and no domains
> are registered — anything that looks like checkout or availability says so in the UI.

## The design

Round one of this rebuild shipped a competent purple-gradient SaaS page. It was also
exactly the kind of page anyone would produce from the prompt “hosting landing page” —
so it was thrown away and redesigned from the subject matter instead.

- **Palette:** paper `#EDF0E6`, ink `#16211D`, cobalt `#243FD6`, survey-yellow `#FFC531`
  (used sparingly, like paint marks on a plot), wash `#CFD9F2`, leaf `#8FBF7A`.
  No gradients, no soft shadows — sharp corners, 2px ink borders, hard offset shadows.
- **Type:** Bricolage Grotesque for display, Archivo for body, IBM Plex Mono only where
  the content is genuinely data (domains, prices, plot references).
- **Layout:** left-aligned and asymmetric. The hero is a plotted SVG map (blocks, a park,
  a river, a pin) with the domain search built into it — searching glides the pin to a
  parcel and stamps the label with the best available name. That's the one orchestrated
  motion moment; everything else is quiet.
- **Sections as artifacts:** pricing is a *registry ledger* table; features are a *map
  legend* with drawn symbols; the old five autoplaying-video blocks became a *route* of
  five stops (signup → scale is a real sequence, so the stops are earned); the control
  panel is a *blueprint* (Sheet A-101); the guarantee is a rotated *stamp*; the footer
  ends in an oversized cropped wordmark.

## Experiment

> **One-shot autonomous rebuild.** Executing model: **`opencode/muse-ember-1.1-free`**
> (Muse Ember 1.1 Free). The model explored the original repo → ran it and verified its
> failures → captured BEFORE screenshots → rebuilt it → then, on request, discarded its
> own first visual design and redesigned the whole UI from scratch → tested everything
> with Playwright against production builds → committed and pushed each round. A human
> gave the brief and reviewed the result.

## Before / After

### The 2022 original

![Before — desktop](docs/before-desktop.png)

*Verified with Playwright against the running original: 9 of 15 images broken
(`cdn.rareblocks.xyz` DNS dead, `assets.hostinger.com` 404s), all 5 videos dead,
33 of 35 links without `href`, 8 `<h1>`s, and a domain form that submitted to `#`.*

![Before — mobile](docs/before-mobile.png)

### Round 1 (discarded — the generic purple version)

![Round 1 — discarded design](docs/round1-desktop.png)

*Working, but indistinguishable from any template SaaS page: purple gradients, rounded
cards, dashboard screenshot mock. Kept in `docs/` as evidence of the discarded direction.*

### Round 2 (current)

![After — desktop](docs/after-desktop.png)

![After — mobile](docs/after-mobile.png)

| Registry-ledger pricing | Blueprint control panel |
|---|---|
| ![Pricing ledger](docs/after-desktop-pricing.png) | ![Blueprint panel](docs/after-desktop-panel.png) |

| Domain search plotted on the map | Route of stops · stamp guarantee |
|---|---|
| ![Domain search](docs/after-desktop-domain.png) | ![Journey](docs/after-desktop-journey.png) |

| Accessible checkout dialog |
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
npm run start
npm run lint
npm run typecheck
npm run test:e2e   # Playwright vs production build, desktop + mobile
```

Optional env vars (see [`.env.example`](.env.example)) — none are required:
`NEXT_PUBLIC_SITE_URL`, and `DOMAIN_REGISTRAR_API_KEY` (presence is reported by the API;
the checker remains the deterministic demo-seed in this rebuild).

## Architecture

```
app/
  layout.tsx            Fonts (Bricolage Grotesque / Archivo / IBM Plex Mono), SEO metadata
  page.tsx              Composes the sections
  globals.css           Paper/ink/cobalt/signal tokens, focus, reduced-motion, pin animation
  api/domain/route.ts   GET ?q=name → validated demo-seed availability (400 on bad input)
  api/plans/route.ts    GET → plan catalogue (lib/plans.ts is the single source of truth)
  api/hello/route.ts    Legacy compat: keeps { name: "John Doe" } + adds plan endpoints
components/
  Navbar.tsx            Plot-mark logo, anchor nav, aria-expanded mobile menu
  PlotHero.tsx          SVG plot map + pin state + domain search + registry results
  Pricing.tsx           Ledger table, working persisted monthly/yearly switch
  CheckoutDialog.tsx    Accessible modal: period radio, email validation, demo reference
  Sections.tsx          Features legend · blueprint Panel · Journey route · Testimonials
                        · Guarantee stamp · FAQ accordion
  DashboardMock.tsx     Blueprint-sheet control panel (Sheet A-101)
  Footer.tsx            Ink footer, real anchor links, oversized cropped wordmark
lib/
  plans.ts              Plan data + INR formatting (shared by UI and API)
  domain.ts             Deterministic seeded checker, validation, reserved names
e2e/rebuild.spec.ts     9 Playwright tests × desktop+mobile: zero-console-error render,
                        toggle persistence, domain search + pin label, dialog, legacy
                        redirects, API validation, carousel/FAQ, mobile menu
```

Key decisions:

- **Moved to the repo root** (the original lived in nested `redesign/` with no root
  `package.json`) — Next.js 16 App Router + TypeScript; old folder removed in git history.
- **No external assets at all.** Dead hot-links replaced by drawn SVG/CSS. Fonts are
  self-hosted via `next/font`.
- **Honest fallback:** `/api/domain` is a deterministic seeded checker labelled
  `demo-seed` in the UI — reserved names are taken, short names price as premium.
- **Persistence:** billing period and recent searches in `localStorage`
  (`useSyncExternalStore`, SSR-safe).
- **Legacy redirects:** `/guranty`, `/vedio1–5`, `/buissnes`, `/pricingsection`, etc.
  permanently redirect to modern anchors.

## What changed

| Area | 2022 original | Round 1 | Now (round 2) |
|---|---|---|---|
| Visual identity | Chaotic pink/purple/orange sections | Purple-gradient SaaS template | Survey-map identity: paper/ink/cobalt/signal, Bricolage + Archivo + Plex Mono, sharp corners, hard shadows, no gradients |
| Hero | Hot-linked illustration, clipped by nav | Dashboard-mock card | Interactive plot map; search moves the pin |
| Pricing | Decorative switch, static prices | Cards + working toggle | Registry-ledger table + working persisted toggle |
| Domain search | Posts to `#`, never answers | Dark section, demo-seed API | Integrated into hero map; results as registry entries with Taken stamps |
| Videos/images | 9 broken images, 5 dead videos | CSS mock, stat cards | SVG map, blueprint sheet, drawn route — zero external requests |
| Panel | Dead screenshot hot-link | SaaS dashboard card | Blueprint sheet A-101 |
| Guarantee | Misspelled “Guranty”, dead avatars | Section with anchor | Rotated rubber stamp artifact |
| Accessibility/SEO | 8× `<h1>`, empty alt, duplicate metas | Fixed | Still fixed, restyled to the new system |
| Tests | None | 17 passed / 1 skipped | 17 passed / 1 skipped (incl. pin-label assertion) |

## Limitations

- Demo data only: seeded domain availability, no payments or registrations. Production
  needs a registrar API key (server-side) and a payment provider.
- Prices (₹149/₹249 per month billed yearly) are carried over from the original's copy,
  not verified against current Hostinger pricing.
- Testimonials are illustrative copy written for this rebuild, not collected reviews.
- The repo history still contains the original 2022 commits (and round 1) — intentional.

## Verification

- `npm run build` — clean. `npm run lint` — clean. `npm run typecheck` — clean.
- `npm run test:e2e` — **17 passed, 1 skipped** (mobile-menu test skips on desktop by
  design), desktop + mobile, production build, including zero-console-error render.
- Screenshots in [`docs/`](docs/) captured with Playwright from the actual running
  original (2022), round 1, and round 2 at identical 1440×900 / 390×844 viewports,
  and visually inspected after each round.
