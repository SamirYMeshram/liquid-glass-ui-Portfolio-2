# Samir Meshram — Liquid Glass Portfolio

A premium full-stack portfolio built with **Next.js**, **React**, **TypeScript**, **CSS**, and **Node.js**, rebuilt around a forest photographic substrate and an experimental **Liquid Glass** material system using generated SVG displacement maps.

## Highlights

- App Router based Next.js project
- TypeScript-first codebase
- Experimental Liquid Glass UI using generated SVG displacement maps
- Reusable glass components and floating liquid dock
- Multi-page portfolio structure
- Responsive layout
- SEO metadata, sitemap, and robots support
- Contact form with optional Resend email delivery

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- CSS
- Node.js
- Resend (optional for email)

## Pages

- `/` — Home
- `/about`
- `/projects`
- `/skills`
- `/services`
- `/journey`
- `/contact`
- `/glass-lab`

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Start development server

```bash
npm run dev
```

Open `http://localhost:3000`

### 3) Build for production

```bash
npm run build
npm start
```

## Contact Form Setup (Optional)

By default, the contact form works in a safe local mode and logs form submissions to the server console.

To send real emails:

1. Copy `.env.example` to `.env.local`
2. Add your Resend API key
3. Set a sender email

Example:

```env
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
```

## Notes About the Liquid Glass Effect

- The project uses a generated SVG displacement-map approach for the glass material.
- Chromium-based browsers provide the best support for `backdrop-filter: url(#svgFilter)`.
- In browsers with weaker support, the UI still degrades into a softer glass-like fallback.

## Project Structure

```txt
app/
  about/
  projects/
  skills/
  services/
  journey/
  contact/
  glass-lab/
  api/contact/
components/
  liquid/
  sections/
  ui/
data/
lib/
public/
```

## Useful Commands

```bash
npm run dev
npm run build
npm run start
npm run typecheck
npm run lint
```

## Deployment

You can deploy this project to:

- Vercel
- Netlify (with Next.js support)
- Your own Node.js server

## License

This portfolio source is provided for personal use and customization.


## V6 Visual Update

This version uses the supplied forest/water photograph as the global background across all pages. Glass surfaces are intentionally less transparent than the earlier optical draft, with stronger milky tint, better rim definition, specular layers, inner light, refraction filters, and animated water/mist overlays.

The design keeps the background visible enough for refraction while reducing over-transparency for readability.


## V7 Patch

- Fixes React hydration mismatch caused by random client/server SVG filter ids.
- Uses React `useId()` for stable SVG filter ids.
- Calibrates Liquid Glass transparency to a medium level: not too solid, not too invisible.
- Keeps the forest image visible through the glass while preserving text readability.


## V8 Visual System Update

This version corrects the full visual language: refined typography with a display/body font pairing, forest-aware color palette, reduced washed-white glass, improved readability, cleaner spacing, calmer cards, and medium glass density.


## V9 Dark-Clear Liquid Glass Update

This version removes the washed-white glass look and shifts the material into a darker, forest-aware clear-glass system. Panels now use dark transparent tint, sharper optical rims, subtler highlights, and improved typography/color hierarchy.


## V10 Visible Forest Correction

This version restores the supplied forest image as the visible page identity. It reduces dark overlays, reduces effective blur, lowers glass fill, keeps optical rims, and balances liquid-glass readability with background visibility.
