# Som Sokraksa — Portfolio

A personal portfolio for **Som Sokraksa**, a Software Developer based in Phnom Penh, Cambodia. Built with Next.js, React Three Fiber, and Tailwind CSS.

## Features

- **Hero** with an interactive 3D background (animated perspective grid) and a cursor-reveal portrait switch.
- **About** section with a bio and details.
- **Skills** — a categorized layout (Frontend / Styling & Motion / Backend & Tooling) with brand logos, over an animated flowing-line backdrop shared through to the footer.
- **Projects** and **Contact** sections.
- Fully responsive, light theme, with the author's photo as the favicon.

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [React 19](https://react.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) + [drei](https://github.com/pmndrs/drei) + [three.js](https://threejs.org) for the 3D
- TypeScript
- [Geist](https://vercel.com/font) font via `next/font`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint

## Project Structure

```
src/
├── app/            # App Router entry (layout, page, globals, icon)
├── components/
│   ├── layout/     # Navbar, Footer
│   ├── sections/   # Hero, About, Skills, Projects, Contact
│   └── three/      # Scene (3D grid background)
├── data/           # Projects data
└── lib/
    └── site.ts     # Single source of truth: name, nav, hero, about, skills
```

## Customization

Most text and content lives in [`src/lib/site.ts`](src/lib/site.ts) — edit your name, nav links, hero details, bio, and the grouped skills list there.

Skill icons are pulled from [Simple Icons](https://simpleicons.org); each skill has a `slug` matching an icon on that site.

## Deploy

Deploy on [Vercel](https://vercel.com/new) (recommended for Next.js) — push this repository and import it, no configuration needed.
