# Craft — The Design Studio 🏠

**Designing Interiors, Defining Elegance**

Premium interior design & 3D visualization studio website based in Morbi & Rajkot, Gujarat, India.

![Craft Design Studio](Logo.png)

## 🌐 Live Preview

Open `index.html` in your browser to view the website.

## ✨ Features

- **Awwwards-level animations** — Rotated text reveals, magnetic cursor, parallax scrolling
- **Horizontal scroll gallery** — GSAP ScrollTrigger-powered project showcase
- **Responsive design** — Optimized for all screen sizes (desktop, tablet, mobile)
- **SEO optimized** — JSON-LD schema, OpenGraph tags, semantic HTML5
- **Accessible** — WCAG-compliant focus states, skip links, ARIA labels
- **Performance optimized** — Lazy loading, deferred scripts, preloaded assets

## 🛠️ Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, CSS Grid, Flexbox, animations
- **JavaScript** — Vanilla JS (ES6+)
- **GSAP 3** — ScrollTrigger for scroll-based animations
- **Lucide Icons** — Lightweight SVG icon set
- **Google Fonts** — Cormorant Garamond, Inter, Space Grotesk

## 📁 Project Structure

```
├── index.html              # Main homepage
├── style.css               # Global styles
├── script.js               # Animations & interactions
├── Logo.png                # Studio logo
├── vhzala.jpeg             # Founder photo
├── yash.jpeg               # Founder photo
├── projects/               # Individual project pages
│   ├── flora-11.html
│   ├── golden-heights.html
│   ├── silver-heights.html
│   ├── office-design.html
│   ├── sthapatya.html
│   ├── twin-tower.html
│   ├── project.css
│   └── project.js
├── Flora 11/               # Project renders
├── Golden Heights/          
├── Silver Heights/          
├── Office Design/           
├── Sthapatya/               
└── Twin Tower/              
```

## 👥 Founders

- **Vishvarajsinh Zala** — Co-founder
- **Yash Gharvaliya** — Co-founder

## 📍 Locations

- **Morbi** — Shreeji Arcade, 1st Floor, Opposite VI Store, Sanala Road, Morbi - 363641
- **Rajkot** — Kataria Chowkdi, Near Housing

## 📱 Social

- Instagram: [@craft_design_studio1](https://instagram.com/craft_design_studio1)

---

© 2025 Craft — The Design Studio. All rights reserved.

## How the website is built (since 23 December 2026)

- `npm run build` runs `build-site.mjs`, which writes the whole site into `dist/`. Cloudflare Pages does this on every push to `main`.
- The designed pages, styles, scripts, pictures and films are in `redesign/`. `gu-*.html` and `hi-*.html` are the Gujarati and Hindi pages.
- Articles come from `src/data/blogsData.json`. The weekly bot adds to that file and the page, journal list, feed and sitemap follow by themselves.
- When a designed page changes, update the `EDITED` date in `build-site.mjs`.
- The previous website (Astro and React, in `src/`) is kept on the branch `old-site`: https://old-site.craft-design-studio.pages.dev (hidden from search). To go back to it, revert the commit that launched the new site.
