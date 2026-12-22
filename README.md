# EREN.OS

My personal developer portfolio, designed as a browser-based desktop.

**Live site:** https://eren123h.github.io/portfolio/

Instead of a single scrolling page, visitors explore the portfolio through desktop apps opened from a dock: projects, a terminal, an about page, skills and my resume.

## What's inside

- **Projects:** Selected work with screenshots, short descriptions, technology tags and a link to the GitHub repository or live demo.
- **Terminal:** A simulated terminal with `help`, `about`, `projects`, `skills` and `clear` commands, plus command history with the arrow keys. Commands only return portfolio text; visitor input is never executed.
- **About:** Education, internships and contact links.
- **Skills:** Technologies grouped by area, each backed by the project or internship where it was used. No made-up proficiency percentages.
- **Resume:** A preview of my CV with a link to the PDF.
- **Contact card:** A floating envelope that opens email, LinkedIn and GitHub links.

## Accessibility and performance

- Fully usable with the keyboard: focus stays inside the open window and Escape closes it.
- Respects the device's reduced-motion setting.
- Apps open full-screen on mobile instead of as small windows.
- No backend, external font requests or third-party APIs. The site is fully static.

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS, Motion and Lucide icons. Deployed to GitHub Pages with GitHub Actions.

## Running locally

Requires Node.js 20.19 or newer.

```sh
npm ci
npm run dev      # development server at http://127.0.0.1:5173/
npm test         # terminal command tests
npm run build    # type check and production build
```

Every push to `main` runs the tests, builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).

## Project structure

```
src/
├── components/   # Desktop, menu bar, dock, windows, astronaut and contact card
├── apps/         # Content of each app, including the terminal
├── data/         # Profile, projects, experience and skills (shared with the terminal)
└── styles.css    # Design tokens, wallpaper and responsive styles
public/
├── projects/     # Project screenshots
└── resume/       # CV and its preview image
```

Content sources are documented in `docs/content-sources.md`.
