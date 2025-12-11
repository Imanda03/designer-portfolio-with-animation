#  Kabita  Personal Portfolio (UI/UX + Frontend)

> A sleek, animated portfolio built with React, TypeScript, Vite, Tailwind and Framer Motion.

---

##  Quick Preview
Open locally:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## About
Kabita is a modern, responsive portfolio showcasing UI/UX and frontend work. It features animated backgrounds, an interactive hero, project sections, and a lightweight blog system (JSON-driven). The app emphasizes motion, clean typography, and a minimal-but-crafted design system.

---

## Features
- Smooth entrance and hover animations via `framer-motion`
- Image/three.js backgrounds and subtle parallax effects
- Tailwind-friendly utility classes for rapid styling
- Editable blog content in `blogs.json`
- Accessible, keyboard-friendly components and semantic markup
- Deterministic iconography and polish across skill tiles

---

## Tech Stack
- React 19 + TypeScript
- Vite for fast dev server and builds
- Framer Motion for animations
- Tailwind CSS (utility-first styling)
- Axios for HTTP utilities (included)
- Three.js for advanced backgrounds

---

## Project Structure (important files)
- `index.tsx`  App bootstrap
- `App.tsx`  Routes and top-level layout
- `components/`  All UI components (Hero, About, Projects, Blog, Contact, etc.)
- `blogs.json`  Simple blog content used by the `Blog` component
- `api.ts`, `axios.ts`  small networking helpers
- `constants.ts`  shared constants (skills, profile, etc.)

---

## Customization & Editing
- Update your name, bio, and images in `constants.ts` (see `INITIAL_PROFILE`).
- Add/remove skills in `constants.ts` (`SKILLS`)  deterministic icons pick a stable glyph per skill name.
- Edit blog content in `blogs.json`  simple JSON entries rendered by the `Blog` component.
- Replace hero/profile images in the `public` folder or by updating the image urls used in `INITIAL_PROFILE`.

---

## Accessibility & Performance
- Images use `object-cover` with proper alt text defined from the profile data.
- Motion is subtle and not required for interaction; components remain usable without animations enabled.
- Keep images optimized for best Lighthouse scores and fast initial paint.

---

## Deployment
This app builds to static assets via Vite. Deploy anywhere static files are supported:
- Vercel (recommended)
- Netlify
- GitHub Pages (via `npm run build` + custom steps)

Example (Vercel): push to a Git repo and connect the project  Vercel auto-detects Vite projects.

---

## Contributing
Want to improve the visuals or add a new section? PRs are welcome  focus on small, well-scoped changes. Keep styles consistent and prefer existing utility classes.

---

## Credits
Designed and implemented with love . Icons are inline SVGs in `components/About.tsx` (deterministic selection based on skill name).

---

## License
Add a license file if you plan to open-source. Otherwise keep this repo private.

---

Made with motion and style 

---
