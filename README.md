# José Manuel Mosquete Abreu — Portfolio

Personal portfolio site for **José Manuel Mosquete Abreu**, Blockchain
Engineer & Solidity Developer, built to present his background and
projects to recruiters.

Built with React + Vite, featuring an interactive 3D particle-network
background powered by Three.js, and a light/dark theme toggle.

## Features

- **Interactive Three.js hero background** — a rotating blockchain-style
  node network built with `@react-three/fiber`. Nodes react to the cursor
  (repulsion on hover, shockwave burst on click), animated "transaction"
  packets travel along the connections, and the whole scene is rendered
  with bloom/glow post-processing (`@react-three/postprocessing`).
- **Light / dark mode** with a toggle in the navbar, persisted to
  `localStorage` and respecting the OS preference on first visit. A small
  inline script in `index.html` sets the theme before React mounts to
  avoid a flash of the wrong theme.
- **Sections**: Hero, About, Experience (grouped by company with
  sub-positions, LinkedIn-style), Skills, Projects, Education,
  Certifications, and Contact.
- **Scroll-triggered animations** via `framer-motion`.
- Fully responsive layout.

## Tech stack

| Purpose            | Library                                          |
| ------------------ | ------------------------------------------------- |
| UI framework        | React 19 + Vite (rolldown-vite)                   |
| 3D / WebGL          | `three`, `@react-three/fiber`, `@react-three/drei` |
| Post-processing     | `@react-three/postprocessing`                      |
| Animation           | `framer-motion`                                    |
| Icons               | `react-icons`                                      |
| Linting             | `oxlint`                                           |

## Project structure

```
src/
  components/        UI sections (Hero, About, Experience, Skills, ...)
  components/NetworkScene.jsx   Three.js interactive background
  context/ThemeContext.jsx      Light/dark theme provider
  data/content.js               All editable content (profile, experience,
                                 skills, projects, education, certifications)
  index.css                     Design tokens & global styles
index.html                      Entry HTML + no-flash theme script
```

## Editing content

All resume/portfolio content lives in a single file:
[`src/data/content.js`](src/data/content.js). Update the exported objects
(`profile`, `skills`, `projects`, `experience`, `education`,
`certifications`) to change what's shown on the site — no need to touch
any component.

## Getting started

```bash
npm install
npm run dev       # start local dev server (http://localhost:5173)
npm run build      # production build to dist/
npm run preview    # preview the production build locally
```

## Deployment

The app builds to a static `dist/` folder and can be deployed to any
static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages):

```bash
npm run build
```

Then upload/point your host at the generated `dist/` directory.

## Contact

- Email: jmma1995@gmail.com
- LinkedIn: [josé-manuel-mosquete-abreu](https://www.linkedin.com/in/josé-manuel-mosquete-abreu-662691166)
- GitHub: [axie10](https://github.com/axie10)
