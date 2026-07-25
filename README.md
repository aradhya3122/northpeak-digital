# Northpeak Digital

A responsive, single-page website for **Northpeak Digital**, a fictional digital agency. Built as a static site with HTML5, CSS3, and vanilla JavaScript — no frameworks, no build tools, no dependencies.

## Project Structure

```
northpeak-digital/
│
├── index.html      Semantic markup for all sections
├── style.css       All styling, layout, and responsive rules
├── script.js       Mobile nav, scroll effects, and form validation
└── README.md       This file
```

## Tech Stack

- HTML5 (semantic markup)
- CSS3 (custom properties, Grid, Flexbox — no preprocessor)
- Vanilla JavaScript (no libraries or frameworks)
- Google Fonts: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (display) and [Inter](https://fonts.google.com/specimen/Inter) (body)

No React, no Node.js, no npm, no build step. Open `index.html` directly or deploy as-is.

## Sections

1. **Hero** — navigation, headline, supporting copy, primary/secondary CTAs
2. **Services** — 6 service cards (Web Design & Development, SEO & Search Visibility, Brand Strategy, Performance Marketing, Content & Creative, Analytics & Growth)
3. **Results & Testimonials** — 3 measurable results and 3 client testimonials
4. **Pricing** — Starter, Growth (highlighted), and Scale plans
5. **Contact** — validated contact form (name, email, company, service, message)
6. **Footer** — site links and training task credit line

## Features

- Fully responsive from 360px to 1440px+ with no horizontal scrolling
- Accessible mobile navigation with keyboard support (Escape to close, focus management)
- Client-side form validation:
  - Required field checks (name, email, service, message)
  - Email format validation
  - Minimum message length (20 characters)
  - Inline, screen-reader-friendly error messages (`role="alert"`)
  - Success confirmation message on valid submission
  - No backend — form submission is prevented and simulated client-side
- Semantic HTML5 with proper heading hierarchy and ARIA attributes
- Visible keyboard focus states throughout
- Subtle scroll-reveal animations via `IntersectionObserver` (respects `prefers-reduced-motion`)
- Lightweight: no external JS libraries, minimal dependencies (Google Fonts only)

## Local Development

No build step required. Either:

1. Open `index.html` directly in a browser, or
2. Serve the folder locally for the best experience (recommended for testing relative paths and smooth scrolling):

   ```bash
   # Using Python
   python3 -m http.server 8000

   # Using Node's http-server (if installed globally)
   npx http-server .
   ```

   Then visit `http://localhost:8000`.

## Deployment

This project is 100% static and can be deployed directly to:

- **Netlify** — drag and drop the `northpeak-digital` folder, or connect the repo
- **Vercel** — import the repo, no framework preset needed (static site)
- **GitHub Pages** — push to a repo and enable Pages on the `main` branch root

No environment variables, build commands, or server configuration required.

## Browser Support

Tested against modern evergreen browsers (Chrome, Firefox, Safari, Edge). Uses standard CSS Grid, Flexbox, and `backdrop-filter` (with graceful degradation where unsupported).

## Performance & Accessibility

The site is built with performance and accessibility as first-class goals: minimal dependencies, optimized CSS, semantic structure, and keyboard/screen-reader-friendly interactive elements. No Lighthouse scores are claimed here — run Lighthouse locally (Chrome DevTools → Lighthouse tab) against the deployed site to generate actual scores.

## Credit

Built for **[Digital Heroes](https://digitalheroesco.com)** Training Task.
