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
- Photos are free Unsplash photos (listed in `lib/photos.ts`); icons, the hero map and the logo are SVG drawn for this project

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

- `public/logo.svg` — full logo for light backgrounds (mark + wordmark, text outlined to paths)
- `public/logo-white.svg` — the same logo for photo and dark backgrounds
- `public/favicon.svg` — square icon
- `public/favicon.ico`, `public/favicon-32.png`, `public/apple-touch-icon.png` — raster favicons

The mark is a gabled house whose window is a beacon light. *Huur* means rent; a *baken* is a beacon that guides ships safely. The brand promise is a clear, safe route to selling a rented property.

### Colours

| Name | Hex | Use |
| --- | --- | --- |
| Ink | `#1A1A1A` | Headings, logo, table header |
| Beacon orange | `#F4511E` | Brand accent: logo light, title underlines, icons, large text |
| Button orange | `#D4420F` | Buttons (white text passes WCAG AA, 4.6:1) |
| Orange text | `#C93D0E` | Small orange text on white |
| Grey | `#5F6368` | Body text |
| Light grey | `#F6F6F6` | Alternate section backgrounds |
| Blush | `#FDEEE8` | Quote band, tags, chips |
| Finder blue | `#1E88E5` | Hero finder button |

Why: a calm, photo-led layout with one warm accent. The orange is the beacon light from the logo; everything else stays neutral so the photos and the call to action stand out.

### Fonts

- **Inter** (400–700, variable, self-hosted) — headings, body text and UI

Free on Google Fonts. The wordmark in the logo is outlined, so it needs no font.

### Photos

All photos are from [Unsplash](https://unsplash.com) (free licence) and are listed in `lib/photos.ts`.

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
