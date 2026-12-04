# Mouna AI · website + prototypes

A static, multi-page build of the Mouna AI design (Alexandria University data science graduation project, 2026–27).

## Open it

Double-click `index.html`, or serve the folder:

```
python -m http.server 8797 --directory mouna-site
```

Then open http://localhost:8797. There are no build steps. Everything is plain HTML, CSS and JS.

## Pages

| File | What it is |
|---|---|
| `index.html` | Public landing page, English + Arabic (toggle in the header) |
| `app.html` | Household app (design by Mahmoud, role 5): overview, pantry, stores, price comparison, split basket with the consolidation suggestion, checkout, orders, sign-up and household setup (EN + AR, sidebar on desktop, bottom tabs on phones) |
| `store.html` | Store workspace (same design): store sign-in, products & stock, preparing an order with expiry dates |
| `admin.html` | Admin panel: the 21 AI models, filter, search, detail drawer |
| `design-system.html` | Tokens, type, components and motion reference (still shows the previous app components) |
| `design/index.html` | Mahmoud's design preview: every screen on one page, with a screen picker, plus the empty / error states |

Deep links: `app.html?view=home`, `pantry`, `stores`, `compare`, `cart`, `suggestion`, `checkout`, `order`, `auth`, `household`; `store.html?view=merchant-login`, `inventory`, `merchant-order`. Add `&lang=ar` for Arabic (the choice is remembered across pages). A store view opened on `app.html` (or a household view on `store.html`) moves to the right page by itself.

## Stack

- **Motion:** anime.js 4.4.1 (MIT), vendored in `vendor/`. Scroll reveals, word-split headlines, SVG line drawing, springs, count-ups.
- **Interaction patterns** follow kokonutui components (notification stack, cart button, smooth drawer, AI state loading, magnet button, background paths, dot field, swipe tabs), rebuilt in vanilla JS because kokonutui itself is React + Tailwind.
- **Fonts:** Bricolage Grotesque (display) + Figtree (interface) from Google Fonts; IBM Plex Sans Arabic, all self-hosted in `fonts/` with their SIL OFL notices.
- Respects `prefers-reduced-motion`: animations are skipped and content shows in its final state.

## Households

- Two kinds of home: **Just me** and **Shared home** (a family, friends or students under one roof).
- Every member has a sex (male / female) and an age group (child, teen, adult, older adult). The person signing up is always an adult or older adult.
- Others join with an invite code (`MNA-48C2` in the prototype) and pick themselves from the members already listed, or add themselves.

## Deploy

A static site with no build step: publish the folder root as it is.

- **Netlify:** Add new site → Import from GitHub → leave the build command empty, publish directory `.`. Or drag the folder onto app.netlify.com/drop.
- **Vercel:** Add New Project → import the repo → Framework preset *Other*, no build command, output directory `.`.
- **Cloudflare Pages:** no build command, build output directory `/`.
- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`. On a free plan the repository must be public.

All links are relative, so the site also works from a sub-path (for example `username.github.io/repo/`). `start.bat` is only for running it locally on Windows.

## Changing the look

Colours, radii, shadows and fonts are tokens in `css/base.css` (`:root`). Change them there and every page follows. The app screens add their own styles in `design/design.css` and `design/premium.css`. The approved logo is `design/assets/mouna-logo-approved.png` (the app uses the small `mouna-logo-480.webp` copy); the mark is `design/assets/mouna-mark.svg`, also used for `favicon.svg` and the `brand-mark` SVG on the landing, admin and design-system pages.

## Notes

- The app and store screens still run on sample data from `design/demo-data.js` (no backend yet). Their state lives while the page is open; a reload resets it. Wiring them to Supabase replaces `MOUNA_DEMO` (including `profile`, the signed-in person) with real data; see `docs/design.md` for the notes to roles 1 and 4.
- `app.html` and `store.html` run the same `design/design.js` with `window.MOUNA_APP = { mode: 'customer' | 'store' }`. Without that line (as in `design/index.html`) it runs as the all-screens design preview.
- Accuracy and training dates for live models are left as `[MAE after testing]` and `[training date]` placeholders until the models are evaluated.

## Role 5 design handoff

The live `app.html` and `store.html` now use this design. Open [`design/index.html`](design/index.html) for the bilingual interactive screen designs. Start with [`docs/design.md`](docs/design.md) for the screen inventory, implementation notes, evidence and validation. All numbers in the design prototype are sample fixtures.
