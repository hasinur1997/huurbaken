# Huurbaken

Website for Huurbaken, a fictional German company that buys rented homes and buildings directly from their owners. The main goal of the site is lead capture: property owners leave their details so Huurbaken can contact them.

Built for the Marstark 24-Hour Build Challenge.

## Live site and repository

- Live: _add HTTPS link after deploy_
- Repository: _add Git link_

## Tech stack

- **Next.js 16** (App Router) with **TypeScript** and React 19
- Static export (`output: "export"`): the build is plain HTML/CSS/JS in `out/`, hostable anywhere over HTTPS
- No UI framework; hand-written CSS in `app/globals.css`
- All illustrations are inline SVG drawn for this project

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
| Ink blue | `#13294B` | Primary: logo, headings, dark sections |
| Beacon yellow | `#F5B700` | Accent: buttons, highlights, the light in the logo |
| Deep beacon | `#C98F00` | Accent text on white (passes contrast for large text), "baken" in the wordmark |
| Sky mist | `#E9EFF7` | Soft section backgrounds |
| Slate | `#4A5872` | Body text |
| Night | `#0D1E38` | Footer |

Why: deep blue reads as trustworthy and financial, which owners need when selling a property. The warm beacon yellow adds approachability and points the eye to the call to action.

### Fonts

- **Manrope** (700, 800) — headings and wordmark
- **Inter** (400, 500, 600, 700) — body text and UI

Both are free on Google Fonts.

## Run locally

```
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## Deploy

- **Vercel / Netlify / Cloudflare Pages:** import the repository; build command `npm run build`, output directory `out`.
- **GitHub Pages:** the included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push to `main`. Set Settings > Pages > Source to "GitHub Actions".

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Optional. URL that receives leads as JSON |
| `NEXT_PUBLIC_SITE_URL` | Optional. Public URL, used for canonical and hreflang links |
| `NEXT_PUBLIC_BASE_PATH` | Set automatically by the GitHub Pages workflow |

## Note

Huurbaken is fictional. Figures, contact details and addresses on the site are sample content.
