<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Snapfind — Agent Guide

## Quick start

```bash
npm run dev       # dev server on localhost:3000
npm run build     # production build
npm run lint      # ESLint (flat config)
npx tsc --noEmit  # typecheck (no dedicated script — run manually)
```

No test framework is configured.

## Architecture

- **Framework:** Next.js 16.2.4 (App Router), React 19.2. All pages are `"use client"` — no server components.
- **Styling:** Tailwind CSS 4 via `@tailwindcss/postcss` PostCSS plugin. No `tailwind.config.*` file. Uses `@import "tailwindcss"` and `@theme {}` block in `app/globals.css`.
- **Icons:** Material Symbols Outlined — loaded via Google Fonts `<link>` in root layout. Use `<span class="material-symbols-outlined">icon_name</span>`. Icons scale responsively: 20px mobile → 22px tablet → 24px desktop.
- **Animation:** `motion` package (Framer Motion rebrand). Import as `import { motion } from "motion/react"`.
- **Path alias:** `@/*` → project root (e.g. `import X from "@/components/..."`).
- **HTTP client:** `axios` is in dependencies — use it for API calls to backend on port 3001.
- **Image config:** Only `images.unsplash.com` is allowed in `next.config.ts` remotePatterns.

## Design system

All Material Design 3 tokens are CSS custom properties in `app/globals.css` via `@theme {}` block.

**CRITICAL font quirk:** `@theme` defines `--font-body-lg`, `--font-headline-lg`, etc. referencing `var(--font-manrope)` and `var(--font-noto-serif)`. The root layout only loads **Outfit** as `--font-outfit`. These CSS custom properties are never set, so all typography classes fall back to `sans-serif`/`serif`. If you want Outfit applied, update the `@theme` block to use `var(--font-outfit)`.

Typography classes (font-size scales responsively via media queries at 768px and 1024px):

| Class | Mobile size | Desktop size |
|---|---|---|
| `.text-headline-xl` | 28px | 42px |
| `.text-headline-lg` | 22px | 32px |
| `.text-headline-md` | 18px | 22px |
| `.text-body-lg` | 15px | 16px |
| `.text-body-md` | 14px | 15px |
| `.text-label-sm` | 10px | 12px |

Spacing tokens: `--spacing-gutter` (24px), `--spacing-unit` (8px), `--spacing-section-gap` (80px desktop / 48px mobile).

Utility classes in `globals.css`: `.soft-shadow`, `.editorial-shadow`, `.glass-card`, `.ambient-shadow`, `.table-row-hover`, `.custom-scrollbar`.

## Route groups

| Group | Layout |
|---|---|
| `(user)/` | UserSidebar (sidebar + main) |
| `(vendor)/vendor/` | VendorSidebar (sidebar + main) |
| `(public)/` | No group layout (uses Header/Footer per-page) |
| `(auth)/` | No group layout (login only) |
| `admin/` | No group layout — has its own `(auth)` and `(dashboard)` sub-groups |

The vendor sidebar (`components/layout/VendorSidebar.tsx`) nav items: Dashboard, Vendor Profile, Bookings, Messages. The `/vendor/packages` route exists but is **not linked** in the sidebar.

## State of completion

| Area | Status |
|---|---|
| Landing, login, vendor listing & detail | Built |
| User dashboard, bookings, favs, messages, profile | Built |
| Vendor dashboard, bookings, messages, profile | Built |
| Admin login page | Built (UI only — 2FA modal, no real auth) |
| Admin dashboard | Built (UI only — mock data, no backend) |
| Admin sub-pages (users, vendors, bookings, packages, payments) | **Stubs** |
| Vendor packages (`/vendor/packages`) | **Stub** (3-line placeholder) |
| Contact page (`/contact`) | **Stub** (`return null`) |
| Backend auth, booking, payment, messaging | Not built |

## Backend (separate app)

Located at `Backend/Backend/` — Express 5 + Mongoose 9, ES modules (`"type": "module"`).

```bash
cd Backend/Backend
npm start         # nodemon app.js on port 3001
```

Requires `MONGODB_URI` env variable (uses dotenv). Server only starts after successful MongoDB connection.

Current state: Only User model (`Models/userModel.js`), controller, and route (`Routes/userRoute.js`) scaffolded. All API routes mounted at `/api`.

**The `Backend/` directory at root is empty** — the real server is one level deeper at `Backend/Backend/`.

## Gotchas

- ESLint config is the new flat format (`eslint.config.mjs`), not `.eslintrc.*`.
- Tailwind v4 uses `@import "tailwindcss"` in CSS, not the legacy `@tailwind` directives.
- No `.env` or `.env.local` files exist in the frontend — env vars for Next.js would need to be added.
- The `lucide-react` package is in dependencies but only used in admin login page (Eye/EyeOff icons). All other components use Material Symbols.
- `new design/` directory contains design reference files (screenshots/specs) — not code.
- `PRICING_PLANS.md` exists at root with plan definitions.
- `CLAUDE.md` just references `@AGENTS.md`.
