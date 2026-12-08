# For The People — Precision Industrial Recruitment Platform

A modern recruitment agency storefront and interactive job board built with **React 19**, **Vite 7**, **Tailwind CSS v4**, **Framer Motion 12**, and **React Router v7**.

## Features

- **Dynamic Job Board (`/candidates`):** Search by keyword and filter by department, location, and employment type (synced to URL query parameters), plus a Recruiter drawer to publish new roles without editing source code.
- **In-App Job Applications (`/jobs/:id`):** Submit applications directly with CV attachment, POPIA consent, and instant tracking reference IDs (`FTP-APP-...`), alongside a properly encoded `mailto:` fallback.
- **Validated B2B & Newsletter Flows:** Controlled forms on `/companies`, `/partner`, and the global footer backed by `src/services/api.js` (supports `VITE_API_BASE_URL` or offline `localStorage` persistence).
- **Accessible & Resilient:** React `ErrorBoundary`, styled 404 fallback (`*`), `MotionConfig reducedMotion="user"`, accessible mobile navigation dialog, branded SEO metadata, `robots.txt`, `sitemap.xml`, and `vercel.json` SPA rewrites.

## Getting Started

```bash
npm install
cp .env.example .env # optional: set VITE_API_BASE_URL for live API
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run lint` | Run ESLint across the codebase |
| `npm test` | Run automated Node test suite (`tests/hr.test.mjs`) |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview production build |

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the module map and service layer overview.

## License

[MIT](LICENSE)
