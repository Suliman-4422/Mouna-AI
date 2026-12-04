# Mouna AI · website + prototypes

A static, multi-page build of the Mouna AI design (Alexandria University data science graduation project, 2026–27).

## Open it

Serve the folder (the pages are rendered by JavaScript, so a local server works better than double-clicking):

```
python -m http.server 8797
```

Then open http://localhost:8797. There are no build steps. Everything is plain HTML, CSS and JS. On Windows, `start.bat` does the same.

## Pages

| File | What it is |
|---|---|
| `index.html` | Public landing page: hero, how it works, homes, features, smart features, for stores, questions |
| `app.html` | Household app: overview, pantry, stores, price comparison, split basket with the consolidation suggestion, checkout, orders, sign-up, household setup and **smart features** (the 2 live and the upcoming AI features) |
| `store.html` | Store workspace: store sign-in, products & stock, preparing an order with expiry dates |
| `admin.html` | Admin: the 21 AI models, live / coming-soon filter, search and a detail panel for each |
| `design-system.html` | Design system: logo, colour, type, space and shape, components, cards, icons and the rules every screen follows |
| `design/index.html` | Design preview: every screen on one page, with a screen picker, plus the empty / error states |

Every page is English + Egyptian Arabic (toggle in the header), with a sidebar on desktop and bottom tabs on phones. The design is Mahmoud's (role 5); the landing, admin, design-system and smart-features screens were added later in the same style.

Deep links: `app.html?view=home`, `pantry`, `stores`, `compare`, `cart`, `suggestion`, `checkout`, `order`, `auth` (add `&mode=login` for sign-in), `household`, `smart`; `store.html?view=merchant-login`, `inventory`, `merchant-order`. Add `&lang=ar` for Arabic (the choice is remembered across pages). A store view opened on `app.html` (or a household view on `store.html`) moves to the right page by itself.

## Stack

- **One renderer for every page:** `design/design.js` (Mahmoud's screens) plus `design/pages.js` (landing, admin, design system, smart features), both bilingual template functions. Each HTML page sets `window.MOUNA_APP = { mode }` (`landing`, `customer`, `store`, `admin`, `system`) and the script draws that page's screens. Links between pages are worked out from the view name.
- **Styles:** tokens in `css/base.css`; components in `design/design.css` and `design/premium.css`; the added pages in `design/pages.css`. Icons come from `js/core.js`.
- **Fonts:** Bricolage Grotesque (display), Figtree (interface) and IBM Plex Sans Arabic, all self-hosted in `fonts/` with their SIL OFL notices. Nothing loads from another site.
- Respects `prefers-reduced-motion`: animations are skipped and content shows in its final state.
- The previous pages (`js/app.js`, `js/landing.js`, `js/dash.js`, their CSS and anime.js) were removed; they are in git history.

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

`_headers` adds basic security headers on Netlify and Cloudflare Pages (no MIME sniffing, no framing by other sites, a strict referrer policy, camera only for this site). Add a Content-Security-Policy once the pages call Supabase, because it has to allow the project URL.

## Changing the look

Colours, radii, shadows and fonts are tokens in `css/base.css` (`:root`). Change them there and every page follows. Screen styles live in `design/design.css`, `design/premium.css` and `design/pages.css`; `design-system.html` shows all of them in one place. The approved logo is `design/assets/mouna-logo-approved.png` (pages use the small `mouna-logo-480.webp` copy); the mark is `design/assets/mouna-mark.svg` (also `favicon.svg`), with a light version for dark backgrounds.

## Notes

- The app and store screens still run on sample data from `design/demo-data.js` (no backend yet). Their state lives while the page is open; a reload resets it. Wiring them to Supabase replaces `MOUNA_DEMO` (including `profile`, the signed-in person) with real data; see `docs/design.md` for the notes to roles 1 and 4.
- `app.html` and `store.html` run the same `design/design.js` with `window.MOUNA_APP = { mode: 'customer' | 'store' }`. Without that line (as in `design/index.html`) it runs as the all-screens design preview.
- Accuracy and training dates for live models are left as `[MAE after testing]` and `[training date]` placeholders until the models are evaluated.

## Role 5 design handoff

The live `app.html` and `store.html` now use this design. Open [`design/index.html`](design/index.html) for the bilingual interactive screen designs. Start with [`docs/design.md`](docs/design.md) for the screen inventory, implementation notes, evidence and validation. All numbers in the design prototype are sample fixtures.
