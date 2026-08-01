# Amponsah Gliffits — Developer Portfolio

A dark, glassmorphic, futuristic portfolio site built with React, Vite, and
Tailwind CSS — for **Amponsah Gliffits** (Gliffits Tech Hub).

## Features

- Animated hero with typing headline, a live-drawing constellation
  background, and a typed terminal window
- Sections: About, Education & Journey, Skills (with a radar chart),
  Services, Projects (filterable), GitHub, Achievements, Vision, Testimonials,
  FAQ, Contact form
- Framer Motion scroll/hover/page animations throughout
- Loading screen, scroll progress bar, back-to-top button, cursor glow
- Fully responsive, keyboard-accessible, `prefers-reduced-motion` aware
- SEO meta tags, Open Graph image, and a favicon
- All content lives in `src/data/*.js` — no copy is hardcoded into components

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Framer Motion
- Lucide React (icons)
- Recharts (skills radar chart)
- ESLint (flat config)

## Getting Started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

### Other commands

```bash
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
npm run lint      # run ESLint
```

## Folder Structure

```
src/
  assets/          # source images (mirrors what's used from /public)
  components/      # all UI components (one file per component)
    icons/         # small local brand icons (GitHub, LinkedIn)
  data/            # editable content — profile, projects, skills, etc.
  hooks/           # useCountUp, useActiveSection
  utils/           # small helpers (cn)
  App.jsx
  main.jsx
  index.css        # Tailwind import + design tokens (@theme) + global styles
public/
  profile/         # profile photo (replace profile.svg with a real photo)
  images/          # project preview images (replace with real screenshots)
  favicon.svg
  og-image.png
```

## Customization Guide

Everything you're likely to want to change lives in `src/data/`:

- `profile.js` — name, titles, bio, resume link, stats, future-vision goals
- `projects.js` — your project showcase (image, tech, links, status)
- `skills.js` — skill categories and proficiency levels
- `services.js` — services you offer
- `education.js` — education entries and the timeline
- `socials.js` — contact info, social links, GitHub stats
- `testimonials.js` — replace the sample testimonials with real ones
- `faq.js` — frequently asked questions

**Colors & fonts** live in `src/index.css` under the `@theme` block — change
`--color-primary`, `--color-accent`, etc. there to re-theme the whole site.

**Images**: replace `public/profile/profile.svg` with a real photo (`.jpg`
or `.png` both work — just update the `avatar` path in `profile.js`), and
replace the SVGs in `public/images/` with real project screenshots.

**Resume**: drop a PDF at `public/resume-placeholder.pdf` (or update
`resumeUrl` in `profile.js` to point wherever you host it).

## Deployment

This is a static site — any static host works.

- **Vercel / Netlify**: connect the repo, build command `npm run build`,
  output directory `dist`.
- **GitHub Pages**: run `npm run build`, then deploy the `dist/` folder
  (e.g. with the `gh-pages` package, or a GitHub Actions workflow).

## Notes

- Testimonials are placeholder content, clearly labeled as samples — swap
  them for real client feedback once you have it.
- The contact form validates input client-side but isn't wired to a backend
  yet — connect it to a form service (Formspree, EmailJS, etc.) or your own
  API endpoint in `src/components/Contact.jsx`.
- Social/GitHub links in `src/data/socials.js` are placeholders — update
  them with your real profile URLs.
