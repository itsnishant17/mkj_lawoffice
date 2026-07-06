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
└── components/
    ├── Navbar.jsx / .css        # sticky header + mobile drawer
    ├── Hero.jsx / .css          # "Leasehold to Freehold" hero
    ├── Stats.jsx / .css         # trust strip (years, location, ...)
    ├── Services.jsx / .css      # practice-area cards
    ├── Process.jsx / .css       # step-by-step conversion process
    ├── WhyUs.jsx / .css         # reasons to choose the firm
    ├── Contact.jsx / .css       # enquiry form + chamber details
    ├── Footer.jsx / .css        # links + Bar Council disclaimer
    ├── FloatingCall.jsx / .css  # floating "Call Now" button
    ├── Reveal.jsx               # scroll-reveal wrapper (IntersectionObserver)
    └── Icons.jsx                # inline SVG icon set
```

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
