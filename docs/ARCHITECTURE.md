# For The People — Architecture

## Overview

**For The People** is an industrial recruitment platform and dynamic job board built with **React 19**, **Vite 7**, **Tailwind CSS v4**, **Framer Motion 12**, and **React Router v7**.

## Module Map

| Path | Responsibility |
| --- | --- |
| `src/App.jsx` | Application router wrapped in `<MotionConfig reducedMotion="user">` and `<ErrorBoundary>`, with all 12 domain routes plus a catch-all `*` 404 route. |
| `src/services/api.js` | Environment-aware REST client (`VITE_API_BASE_URL`) with offline `localStorage` fallback for job listings, recruiter role publishing, candidate applications, employer/partner inquiries, and newsletter signups. |
| `src/components/layout/Navbar.jsx` | Fixed navigation bar with accessible `createPortal` mobile dialog (`aria-expanded`, `role="dialog"`, `Escape` close, semantic `<Link>` items). |
| `src/components/layout/Footer.jsx` | Global footer with external social links and validated `Stay Connected` newsletter subscription form. |
| `src/components/sections/SectorsShowcase.jsx` | Shared data-driven sector showcase reused across `Candidates.jsx` and `Sectors.jsx`. |
| `src/components/ui/MagneticButton.jsx` | Cursor-following magnetic CTA button respecting `prefers-reduced-motion`. |
| `src/pages/Candidates.jsx` | Dynamic job board with keyword search + department/location/type filters synced to URL query parameters (`useSearchParams`), plus a Recruiter role-publishing drawer. |
| `src/pages/JobDetail.jsx` | Role detail view with in-app POPIA-compliant application form (CV attachment + reference ID) and URL-encoded `mailto:` fallback. |
| `src/pages/Companies.jsx` / `Partner.jsx` | Validated B2B inquiry forms with email, phone, POPIA consent, and `htmlFor`/`id` label bindings. |
| `vercel.json` | SPA fallback rewrite routing deep links to `/index.html`. |
