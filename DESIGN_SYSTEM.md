# Design System — Futuristic Interactive Developer Portfolio

> **Aesthetic Direction:** Midnight Black, Crimson Red & Neon Red · Awwwards-inspired · Tactile Dark-Red Glassmorphism · Real-Time 3D Workspace  
> **Version:** 2.0.0 (Red Futuristic Identity)

---

## 1. Color System

The palette pairs deep obsidian **Midnight Black** depth planes (`#08080C`) with refined **Crimson Red** (`#B91C3B`), restrained **Neon Red** (`#FF1744`) focal energy, and **Soft Rose Crimson** (`#FF647C`) highlights. Red is used intentionally as an accent so content remains spacious, editorial, and effortless to read.

### 1.1 Background & Surface Tokens

| Token | Hex / Value | CSS Variable | Usage |
| :--- | :--- | :--- | :--- |
| **Main Background** | `#08080C` | `--bg-primary` | Root canvas backdrop, primary page background |
| **Secondary Background** | `#110D12` | `--bg-secondary` | Alternating section bands, elevated surfaces |
| **Card Background** | `#171018` | `--bg-card` | Base card surface, solid panels |
| **Glass Surface (Nav)** | `rgba(8, 8, 12, 0.78)` | `--glass-bg-nav` | Sticky navigation bar on scroll |
| **Glass Surface (Card)** | `rgba(23, 16, 24, 0.64)` | `--glass-bg-card` | Glassmorphism cards with dark red undertones |
| **Glass Surface (Modal)** | `rgba(17, 13, 18, 0.88)` | `--glass-bg-modal` | Drawers, case-study modals |

### 1.2 Accent & Brand Tokens

| Token | Hex / Value | CSS Variable | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Accent (Crimson)** | `#B91C3B` | `--accent-primary` | Primary CTA gradient base, card accent borders, active pills |
| **Neon Accent (Neon Red)** | `#FF1744` | `--accent-neon` | High-energy focal accents, active progress bar, 3D rim glow |
| **Soft Accent (Rose Crimson)** | `#FF647C` | `--accent-soft` | Subtle hover highlights, gradient endpoints, soft badges |
| **Crimson Gradient** | `linear-gradient(135deg, #B91C3B 0%, #FF1744 52%, #FF647C 100%)` | `--gradient-crimson` | Display gradient headings, primary CTAs, progress bar |

### 1.3 Text & Foreground Tokens

| Token | Hex / Value | CSS Variable | Contrast vs `#08080C` | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Text (White)** | `#FFFFFF` | `--text-primary` | `19.9:1` (AAA) | Headings, active nav items, primary labels |
| **Secondary Elevated Text** | `#DFDFE6` | `--text-elevated` | `15.1:1` (AAA) | Highlighted body copy, badges |
| **Secondary Text** | `#A0A0AA` | `--text-secondary` | `7.7:1` (AAA) | Body paragraphs, descriptions, inactive nav links |
| **Subtle Text** | `#6E6A75` | `--text-subtle` | `3.9:1` (UI/Large) | Decorative indices, helper annotations |

### 1.4 Border & Stroke Tokens

| Token | Value | CSS Variable | Usage |
| :--- | :--- | :--- | :--- |
| **Border Subtle** | `rgba(160, 160, 170, 0.14)` | `--border-subtle` | Standard minimal cards & dividers |
| **Border Crimson Accent** | `rgba(185, 28, 59, 0.38)` | `--border-accent` | Project cards, active modals, hovered cards |
| **Border Neon Hover** | `rgba(255, 23, 68, 0.55)` | `--border-neon` | Interactive hover glow borders |
| **Border Specular** | `rgba(255, 255, 255, 0.14)` | `--border-specular` | Top-edge glass light catch |

---

## 2. Typography

### 2.1 Font Families (Self-Hosted via `next/font/google`)

| Role | Font Family | Fallback Stack | CSS Variable |
| :--- | :--- | :--- | :--- |
| **Display / Headings** | `Space Grotesk` | `'Inter', system-ui, sans-serif` | `--font-display` |
| **Body / UI** | `Inter` | `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` | `--font-sans` |
| **Code / Telemetry** | `JetBrains Mono` | `ui-monospace, SFMono-Regular, Menlo, monospace` | `--font-mono` |

### 2.2 Fluid Type Scale

| Role | Token | Size (`clamp`) | Line Height | Letter Spacing | Weight |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `--text-hero` | `clamp(2.5rem, 5.5vw, 4.75rem)` | `1.04` | `-0.035em` | `700` |
| **Section Title (H2)** | `--text-h2` | `clamp(1.875rem, 3.5vw, 3rem)` | `1.12` | `-0.025em` | `700` |
| **Card Title (H3)** | `--text-h3` | `clamp(1.25rem, 2vw, 1.625rem)` | `1.25` | `-0.015em` | `600` |
| **Body Base** | `--text-body` | `1rem` (`16px`) | `1.6` | `0em` | `400` |
| **Micro / Eyebrow / HUD** | `--text-xs` | `0.75rem` (`12px`) | `1.4` | `0.08em` | `500` (`uppercase` + mono) |

---

## 3. Spacing, Elevation & Glassmorphism

- **Max Content Width:** `1280px` (`max-w-7xl`), with responsive horizontal gutters (`16px` mobile, `24px` tablet, `40px` desktop).
- **Glassmorphism with Dark Red Undertones:**  
  `background: rgba(23, 16, 24, 0.64); backdrop-filter: blur(20px) saturate(145%); border: 1px solid rgba(185, 28, 59, 0.24);`
- **Glow Restraint:** Soft ambient radial halos (`blur(110px–140px)`) at `0.15–0.32` opacity so dark black space remains dominant.

---

## 4. Animation, Accessibility & Responsive Breakpoints

- **Timing:** `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)`, GPU-composited `transform` & `opacity` only.
- **Reduced Motion & Low-Power Safeguards:** `prefers-reduced-motion` and low-power devices disable parallax, magnetic pull, custom cursor, and continuous 3D loops.
- **Breakpoints:** `base (0px)`, `sm (640px)`, `md (768px)`, `lg (1024px)`, `xl (1280px)`, `2xl (1536px)`.

---

## 5. 3D WebGL Palette Synchronization

- **Scene Background / Fog:** `#08080C` (`--bg-primary`)
- **Key Studio Light:** `#F5E6EA` (warm-neutral specular highlight)
- **Crimson Rim Light:** `#B91C3B` (`--accent-primary`)
- **Neon Red Accent / Bias Light:** `#FF1744` (`--accent-neon`)
- **Soft Rose Highlight:** `#FF647C` (`--accent-soft`)
- **Tone Mapping:** `THREE.ACESFilmicToneMapping` with `toneMappingExposure: 1.08`
