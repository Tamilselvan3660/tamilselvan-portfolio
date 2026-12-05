# Project Architecture Documentation

## 1. High-Level Overview

The portfolio is built on **Next.js 16 (App Router)** with strict **TypeScript**, modular **Tailwind CSS v4** design tokens, **React Three Fiber / Three.js** 3D scenes, **Framer Motion** UI choreography, **Lenis** smooth scrolling, and a validated **Node.js SMTP Contact API** (available both as Next.js Route Handlers and as a standalone Express server).

---

## 2. Folder Structure

```text
d:\portfolic\
├── DESIGN_SYSTEM.md          # Color, typography, spacing, glow, motion, and breakpoint specs
├── ARCHITECTURE.md           # This architecture reference
├── README.md                 # Setup, content editing, and deployment guide
├── vercel.json               # Production security headers for Vercel
├── .env.example              # Server/SMTP/CORS environment variable template
├── public/
│   ├── images/               # Static imagery (tamilselvan-profile.jpg, future screenshots)
│   └── resume/               # Tamilselvan-Resume.pdf served via /api/resume
├── server/
│   └── index.mjs             # Standalone Node.js + Express contact API (port 4000)
└── src/
    ├── app/                  # App Router pages, SEO routes, and API handlers
    │   ├── layout.tsx        # Root fonts, SEO/OG metadata, ThemeProvider, PageShell
    │   ├── page.tsx          # Main portfolio landing page
    │   ├── not-found.tsx     # Branded 404 recovery page
    │   ├── icon.svg          # Custom Midnight/Violet SVG favicon
    │   ├── opengraph-image.tsx # Dynamic 1200x630 Open Graph card
    │   ├── sitemap.ts        # Dynamic sitemap.xml including SSG project routes
    │   ├── robots.ts         # Dynamic robots.txt
    │   ├── projects/[slug]/page.tsx # Statically generated case-study detail pages
    │   └── api/
    │       ├── contact/route.ts     # POST / OPTIONS contact endpoint
    │       └── resume/route.ts      # GET PDF attachment download endpoint
    ├── animations/           # SmoothScrollProvider, PageTransition, ParallaxMedia, variants
    ├── components/
    │   ├── feedback/         # InitialLoader
    │   ├── navigation/       # Navbar, MobileNav, ScrollProgress
    │   ├── projects/         # ProjectCard, ProjectPreviewVisual, ProjectDetailContent, Modal
    │   ├── skills/           # SkillInfoCard, Skills2DList
    │   └── ui/               # Button, GlassCard, GradientText, GlowEffect, Badge, AnimatedStat, CustomCursor
    ├── config/               # Editable typed data (site, navigation, about, skills, projects, experience)
    ├── hooks/                # useActiveSection, useMediaQuery, useMotionCapabilities, useScrollThreshold, useTheme
    ├── layouts/              # PageShell, Container, Section, Footer
    ├── sections/             # HeroSection, AboutSection, SkillsSection, ProjectsSection, ExperienceSection, ContactSection
    ├── services/             # contactClient.ts, contactServerCore.ts
    ├── styles/               # design-tokens.css, globals.css
    ├── three/                # Modular R3F scenes, procedural CanvasTextures, CameraRig, Fallbacks
    └── utils/                # cn, scroll, webgl, contactSchema
```

---

## 3. Performance & 3D Engineering Strategy

1. **Lazy Bundle Splitting:** `HeroWorkspaceCanvas`, `SkillsGalaxyCanvas`, and `ProjectDetailModal` are dynamically imported with `{ ssr: false }`, isolating Three.js/R3F (~933 KB raw async chunk) from the critical initial HTML & hydration bundle.
2. **Render-Loop Throttling:** Both 3D canvases track viewport visibility via `IntersectionObserver`, switching `frameloop` to `"never"` when offscreen and `"demand"` under `prefers-reduced-motion`.
3. **Instancing & Procedural Textures:** Mechanical keycaps (56), hero particles (80), and galaxy dust (120) render as single-draw-call `InstancedMesh` objects. Galaxy edges render in one `<lineSegments>` buffer updated with pre-allocated `Float32Array` memory. Procedural `CanvasTexture` surfaces eliminate external model/texture network requests and dispose cleanly on unmount.
4. **Device Capability Adaptation:** `useMotionCapabilities()` disables 3D scenes, custom pointer cursors, parallax, and magnetic pull automatically on mobile (`< 768px`), coarse touch pointers, reduced-motion preferences, and low-power hardware hints (`hardwareConcurrency <= 2`, `deviceMemory <= 2`, `Save-Data`).

---

## 4. Security & Backend Data Flow

- **Shared Validation (`src/utils/contactSchema.ts`):** Enforces field lengths and email validity on both client and server via Zod, and strips CR/LF characters from email headers.
- **Spam & Abuse Defense (`src/services/contactServerCore.ts` & `server/index.mjs`):**
  - Per-IP sliding/window rate limit (5 requests / 15 minutes, returning `429` + `Retry-After`).
  - Hidden honeypot field (`website`), minimum submit timing (`>= 1500ms`), and URL density cap (`<= 4` URLs).
  - Strict CORS origin checks against `ALLOWED_ORIGINS`.
- **Credential Isolation:** SMTP host, port, user, password, sender, and recipient are loaded strictly from server environment variables (`process.env`). Missing configuration returns `503 SMTP_NOT_CONFIGURED` so the UI never fakes delivery confirmation.

