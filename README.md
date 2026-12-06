# Huurbaken

Website for Huurbaken, a fictional German company that buys rented homes and buildings directly from their owners. The main goal of the site is lead capture: property owners leave their details so Huurbaken can contact them.

Built for the Marstark 24-Hour Build Challenge.

## Live site and repository

- Live: https://huurbaken-xi.vercel.app
- Repository: https://github.com/hasinur1997/huurbaken

## Tech stack

- **Next.js 16** (App Router) with **TypeScript** and React 19
- Static export (`output: "export"`): the build is plain HTML/CSS/JS in `out/`, hostable anywhere over HTTPS
- No UI framework; hand-written CSS in `app/globals.css`
- Illustrations are inline SVG drawn for this project; the hero photo is a free Unsplash photo ("Canal houses in Amsterdam" by Matheo JBT), credited on the page

## What is included

| Route | Purpose |
| --- | --- |
| `/nl/`, `/en/` | Home: hero with quick-start box, 4-step process, comparison with selling through an agent, benefits, property types, lead form, FAQ |
| `/[lang]/how-it-works/` | Detailed timeline and documents checklist |
| `/[lang]/about/` | Story behind the name and company values |
| `/[lang]/faq/` | 8 owner questions, with FAQPage structured data |
| `/[lang]/contact/` | Lead form plus direct contact details |
| `/[lang]/privacy/` | How lead data is used |
| `/` | Sends the visitor to their saved language, else English for English browsers, else Dutch |

- **Bilingual (Dutch and English).** Every page exists at `/nl/…` and `/en/…`, with a working NL/EN switch that keeps you on the same page. `hreflang` alternates and canonical URLs are set per page. All copy lives in `messages/nl.json` and `messages/en.json`.
- **Lead capture.** The hero quick-start (property type + postcode) hands over to a 3-step form: property, situation, contact details. Inline validation, progress bar, consent checkbox, and a confirmation screen with a reference number.
  - Demo mode (default): leads are stored in the visitor's browser (`localStorage`, key `hb-leads`).
  - Live mode: set `NEXT_PUBLIC_FORM_ENDPOINT` (for example a Formspree URL) at build time and leads are POSTed as JSON.
- **Responsive.** Tested at phone (390px), tablet (820px) and desktop (1366px). The menu collapses below 960px; phones get a sticky "request an offer" button that hides while the form is on screen.
- **Accessible.** Skip link, visible focus, labelled fields, 44px+ touch targets, `aria-live` feedback, reduced-motion support.

## Brand identity

### Logo

- `public/logo.svg` — full logo (mark + wordmark, text outlined to paths)
- `public/favicon.svg` — square icon
- `public/favicon.ico`, `public/favicon-32.png`, `public/apple-touch-icon.png` — raster favicons

The mark is a gabled house whose window is a beacon light. *Huur* means rent; a *baken* is a beacon that guides ships safely. The brand promise is a clear, safe route to selling a rented property.

### Colours

| Name | Hex | Use |
| --- | --- | --- |
| Navy | `#1B2A41` | Primary: logo, headings, dark sections |
| Dutch brick | `#C0583A` | Brand accent: logo light, highlights, icons |
| Deep brick | `#B04E31` | Buttons (white text passes WCAG AA, 5.3:1) |
| Brick text | `#9C3F26` | Small accent text on light backgrounds |
| Warm sand | `#F3EEE7` | Soft section backgrounds |
| Slate | `#46536B` | Body text |
| Night | `#141F31` | Footer |

Why: navy reads as trustworthy and financial, which owners need when selling a property. The brick red comes from the facades of Dutch canal houses, so the brand feels local and warm rather than corporate.

### Fonts

- **Manrope** (700, 800) — headings and wordmark
- **Inter** (400, 500, 600, 700) — body text and UI

Both are free on Google Fonts.

## Code structure

| Path | Responsibility |
| --- | --- |
| `app/[locale]/…` | One file per page; server components that only compose blocks |
| `components/` | UI pieces (header, footer, lead form, quick start, shared blocks) |
| `lib/leads/schema.ts` | Lead form fields, options (stable ids), steps and validation rules. Pure TypeScript, unit-tested |
| `lib/leads/sinks.ts` | Where a lead goes. `LeadSink` interface with an HTTPS sink and a local demo sink; add a CRM by adding one class |
| `lib/i18n.ts`, `messages/*.json` | Locales, typed translation keys, page list used by navigation |
| `tests/` | Unit tests (`node:test`) for validation, sanitising and sink selection |
| `scripts/check-i18n.mjs` | Fails the build if Dutch and English keys or placeholders drift apart |
| `vercel.json` | Security headers (CSP, HSTS, nosniff, frame and permission policies) and asset caching |

## Quality checks

```
npm run typecheck   # TypeScript strict mode
npm test            # unit tests
npm run check       # all of the above + translation parity
```

## Run locally

```
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## Deploy

Deployed on **Vercel** (Next.js preset; every push to `main` redeploys). Because the build is a static export, it also runs on Netlify, Cloudflare Pages or GitHub Pages: build command `npm run build`, output directory `out`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Optional. URL that receives leads as JSON |
| `NEXT_PUBLIC_SITE_URL` | Optional. Public URL, used for canonical and hreflang links |
| `NEXT_PUBLIC_BASE_PATH` | Only for hosting under a sub-path, e.g. a GitHub Pages project site |

## Note

Huurbaken is fictional. Figures, contact details and addresses on the site are sample content.
