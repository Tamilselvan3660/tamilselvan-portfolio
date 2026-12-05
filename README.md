# Tamilselvan — Futuristic Interactive 3D Developer Portfolio

A Midnight Black + Crimson Red + Neon Red developer portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **React Three Fiber / Three.js**, **Framer Motion**, and **Lenis**, featuring an interactive 3D developer workspace, 3D Skills Galaxy, cinematic project case studies, vertical experience timeline, and a full-stack SMTP contact API.

---

## Key Features

- **Interactive 3D Hero Workspace (`src/three/HeroWorkspaceCanvas.tsx`)**: Lazy-loaded React Three Fiber scene with central desk, ultrawide IDE display, instanced mechanical keyboard, floating holographic code screens, animated programming symbols, pointer-driven lighting, scroll-coupled camera rig, and mobile/WebGL 2.5D fallback.
- **Interactive 3D Skills Galaxy (`src/sections/SkillsSection.tsx`)**: 25 technologies across 6 categories orbiting a glowing core with neural link lines, category filtering, hover HUD, click detail card, and an accessible 2D matrix fallback.
- **Cinematic Project Showcase (`src/sections/ProjectsSection.tsx`, `src/app/projects/[slug]/page.tsx`)**: 3D tilt cards, category filters, glassmorphic detail modal, and statically generated (SSG) case-study routes.
- **About & Vertical Timeline (`src/sections/AboutSection.tsx`, `src/sections/ExperienceSection.tsx`)**: Centralized editable content, animated statistics (verified-only), and scroll-linked vertical timeline.
- **Full-Stack Contact & Resume Delivery**: Client/server Zod validation, per-IP rate limiting, honeypot + timing + URL-density spam guards, CORS configuration, and environment-configured Nodemailer SMTP delivery via `/api/contact` or standalone Express server (`server/index.mjs`), plus `/api/resume` PDF download.
- **Motion & Accessibility**: `prefers-reduced-motion` and low-power device detection, custom desktop pointer ring, magnetic buttons, subtle image parallax, dark/light theme toggle, and semantic landmarks.

---

## Local Development

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and supply your verified SMTP credentials:

```bash
cp .env.example .env.local
```

> Never commit `.env` or `.env.local`. When SMTP variables are omitted, the contact API safely returns `503 SMTP_NOT_CONFIGURED` instead of faking email delivery.

### 3. Run Development Server

```bash
npm run dev
```

Open `http://localhost:3000`.

### 4. Optional Standalone Express Backend

To run the standalone Node.js + Express contact server on port `4000`:

```bash
npm run api
```

Set `NEXT_PUBLIC_CONTACT_API_URL=http://localhost:4000/api/contact` in `.env.local` if routing form submissions to the standalone Express service.

---

## Editing Portfolio Content

All portfolio content is centralized in typed configuration files under `src/config/`:

| File | Editable Content |
| :--- | :--- |
| `src/config/site.ts` | Owner name, availability badge, verified email, GitHub, LinkedIn, resume path |
| `src/config/about.ts` | Introduction, bio, portrait image, education, focus areas, verified stats, *My Journey* |
| `src/config/skills.ts` | 6 skill categories, 25 technology nodes, optional verified proficiency labels |
| `src/config/projects.ts` | Project metadata, case-study architecture details, verified demo/GitHub URLs, screenshots |
| `src/config/experience.ts` | Education, coding achievements, internships, certifications, workshops |
| `src/config/navigation.ts` | Sticky navbar links and section IDs |

Drop authentic project screenshots in `public/images/projects/` and replace `public/resume/Tamilselvan-Resume.pdf` with your final PDF resume before deploying.

---

## Verification Scripts

```bash
npm run lint       # ESLint check
npm run typecheck  # TypeScript strict check (tsc --noEmit)
npm run build      # Production build (Next.js Turbopack)
```

---

## Deployment Instructions

### Option A: Deploy Full Stack on Vercel (Recommended)

The built-in Next.js App Router API routes (`/api/contact` and `/api/resume`) run natively as serverless/Node functions on Vercel—no separate backend host is required.

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel** (`Framework Preset: Next.js`).
3. Add Environment Variables in **Project Settings -> Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://tamilselvan.vercel.app`)
   - `ALLOWED_ORIGINS` (e.g. `https://tamilselvan.vercel.app`)
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_TO_EMAIL`
4. Deploy. `vercel.json` automatically configures security response headers.

### Option B: Separate Frontend (Vercel) + Express API (Render / Railway / Fly.io)

1. Deploy `server/index.mjs` on **Render** or **Railway** with start command `npm run api` and set `SMTP_*`, `CONTACT_TO_EMAIL`, `CONTACT_API_PORT`, and `ALLOWED_ORIGINS` (including your Vercel domain).
2. In Vercel, set `NEXT_PUBLIC_CONTACT_API_URL=https://<your-express-service>/api/contact` and deploy the Next.js frontend.

---

## Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) — System architecture, directory structure, 3D optimization, and security model
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — Midnight Blue + Electric Violet tokens, typography, spacing, and responsive breakpoints

