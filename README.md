# Mukesh Kumar Jha & Advocates — Website

A single-page marketing website for **Mukesh Kumar Jha & Advocates**, a New
Delhi property-law practice. Built with React 19 + Vite, using small,
self-contained JSX + CSS components.

## Run it

```bash
npm install      # first time only
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
npm run lint     # eslint
```

## Structure

```
src/
├── App.jsx                 # composes all sections
├── index.css               # design tokens (colours, fonts), reset, utilities
├── data/
│   ├── siteInfo.js         # firm name, phones, address, nav links (edit here)
│   └── services.js         # the 8 practice areas shown on the site
├── hooks/
│   ├── tilt.js             # pointer-tracked 3D tilt + shine helpers
│   └── useCountUp.js       # in-view number count-up
└── components/
    ├── Preloader.jsx / .css     # brand curtain shown on load
    ├── Cursor.jsx / .css        # custom cursor (desktop only)
    ├── ScrollProgress.jsx/.css  # gold reading-progress line
    ├── Navbar.jsx / .css        # sticky header + mobile drawer
    ├── Logo.jsx / .css          # vector logo lockup (recolors per context)
    ├── Hero.jsx / .css          # staggered entrance + 3D parallax emblem
    ├── LegalEmblem.jsx / .css   # courthouse line emblem
    ├── Stats.jsx / .css         # trust strip with count-up
    ├── Marquee.jsx / .css       # outlined practice-area ticker
    ├── Services.jsx / .css      # practice-area cards (3D tilt + sheen)
    ├── Philosophy.jsx / .css    # word-by-word quote reveal
    ├── Process.jsx / .css       # step-by-step conversion process
    ├── About.jsx / .css         # advocate profile + nameplate card
    ├── Contact.jsx / .css       # enquiry form + chamber details
    ├── Footer.jsx / .css        # links, giant watermark, BCI disclaimer
    ├── FloatingCall.jsx / .css  # floating "Call Now" button
    ├── Reveal.jsx               # scroll-reveal wrapper (IntersectionObserver)
    └── Icons.jsx                # inline SVG icon set
```

All motion (preloader, cursor, parallax, tilts, marquee) automatically
disables for touch devices and `prefers-reduced-motion` users.

## Routes & SEO

React Router serves three route groups:

| Route | Page |
| --- | --- |
| `/` | Home (all sections) |
| `/services` | Practice-area index |
| `/services/<slug>` | Eleven dedicated service pages |

### The SEO layer — `src/seo/`

All search-optimisation lives in one folder so it is easy to audit and tune:

```
src/seo/
├── site.js       # single source of truth: domain, NAP, geo, hours, areaServed,
│                 #   locale, OG image, sameAs — plus absUrl() for canonicals
├── keywords.js   # target keyword clusters per page and per service
│                 #   (flagship: "leasehold to freehold conversion in Delhi")
├── schema.js     # JSON-LD builders: LegalService+Attorney (one @id entity),
│                 #   WebSite, BreadcrumbList, Service, FAQPage, ItemList,
│                 #   OfferCatalog
├── pages.js      # per-page SEO config (home, services) + buildServiceSeo()
└── index.js      # barrel export → import { pageSeo, buildServiceSeo } from "../seo"
```

`src/components/Seo.jsx` consumes these and renders `<title>`, description,
**keywords**, robots, canonical, **hreflang (en-in)**, Open Graph + Twitter
cards (with the `public/og-cover.png` share image) and every JSON-LD block —
React 19 hoists them into `<head>`. Long-form service copy and per-page SEO
titles/descriptions live in `src/data/services.js`.

**Fill these before launch** (all flagged `TODO` in `src/seo/site.js`):

1. `SITE.url` → the live https domain (drives canonicals + schema `@id`).
2. `SITE.geo` → exact chamber coordinates from Google Maps.
3. `SITE.sameAs` → Google Business Profile, JustDial, LinkedIn, etc.
4. `SITE.email` → public chamber email (optional).
5. Replace `REPLACE-WITH-YOUR-DOMAIN` in `public/sitemap.xml` and
   `public/robots.txt`.

### Static pre-rendering (SSG)

Because this is a JavaScript SPA, `npm run build` alone ships an almost-empty
`<div id="root">` that only fills in after the browser runs JS. To give
crawlers and social scrapers real HTML per URL, build with pre-rendering:

```bash
npm run build:static
# or, with the live domain baked into canonicals/sitemap:
SITE_URL=https://yourdomain.com npm run build:static
```

`scripts/prerender.mjs` serves the build, loads every route in headless
Chrome/Edge, and writes the fully-rendered HTML (title, meta, visible content
and JSON-LD included) to `dist/<route>/index.html`, then regenerates
`sitemap.xml` + `robots.txt` with the real domain and today's date. It needs
Chrome or Edge (`CHROME_PATH=…` to point at it); if none is present the SPA
still works via the fallback config and the step is skipped. **Deploy the
`dist/` folder produced by `build:static`.**

Host fallback for deep links is already configured: `public/_redirects`
(Netlify) and `vercel.json` (Vercel).

### The off-site checklist — this is what actually ranks you locally

On-page SEO (all done above) makes you *eligible*. For a query like
"freehold in Delhi", Google's local pack is driven mostly off-site. In rough
order of impact:

1. **Google Business Profile** — create and verify it at the chamber address
   with the *identical* name, address and phone (NAP) used on this site.
   Choose the right categories (e.g. "Legal services", "Property lawyer").
   This is the single biggest lever for local visibility.
2. **Reviews** — steadily gather genuine Google reviews from clients. Volume,
   recency and replies all matter.
3. **Citations / directories** — list the firm with the same NAP on JustDial,
   Sulekha, IndiaMART, Lawrato, Justia/legal directories and the local bar
   association. Consistency across listings reinforces the entity.
4. **Backlinks** — a few quality links (local news, legal blogs, directory
   profiles) build authority.
5. **Fresh content** — publish occasional articles (e.g. "DDA freehold
   conversion charges explained") as new `/services` or blog pages; each new
   page is another way to rank for a long-tail query.
6. Submit `sitemap.xml` in **Google Search Console** and **Bing Webmaster
   Tools**, then monitor which queries you appear for.

Finally, validate structured data at search.google.com/test/rich-results.

## Editing content

- **Phone numbers, address, working hours, nav links** → `src/data/siteInfo.js`
- **Services / practice areas** → `src/data/services.js`
- **Colours & fonts** → CSS variables at the top of `src/index.css`
- **Logo** → `src/assets/logo.png`

The contact form composes a pre-filled **WhatsApp** message to the firm's
primary number (no backend required). Change the behaviour in
`src/components/Contact.jsx` if you'd rather use email or a form service.

## Note

The footer carries a Bar Council of India compliance disclaimer, since Indian
advocates are restricted from advertising/solicitation. Keep this in place.
