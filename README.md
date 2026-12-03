# 2027 Kawasaki Z900 — Evolved Sugomi Showcase

<p align="center">
  <img src="public/images/z900/studio-rf.jpg" alt="2027 Kawasaki Z900 in Ebony / Metallic Carbon Gray" width="100%" />
</p>

<p align="center">
  <strong>An interactive, motion-driven web showcase for the 2027 Kawasaki Z900 (India Edition).</strong>
</p>

<p align="center">
  <a href="https://z900.vercel.app">Live Demo</a> ·
  <a href="https://github.com/Patelprince6064/Z900">Repository</a>
</p>

---

## Overview

Built with **React**, **Vite**, **Tailwind CSS v4**, **GSAP**, and **Lenis**, this site presents the **2027 Kawasaki Z900** supernaked in **Ebony / Metallic Carbon Gray** (`₹9,99,000*` Ex-Showroom, India single-seat specification). It combines full-bleed hero video playback, scroll-choreographed chapters, animated telemetry counters, and official 2027 Kawasaki Z900 photography and technical data.

---

## Highlights & Sections

- **Preloader & Custom Cursor** — Branded animated loader (`Loader.jsx`), scroll progress indicator (`ProgressBar.jsx`), and a custom interactive cursor (`CustomCursor.jsx`).
- **Hero Stage (`HeroSection.jsx`)** — Full-viewport looping video background with sound toggle, staggered 3D character reveal (`AWAKEN THE BEAST`), and key figures (`948cc` In-Line Four · `124 PS` · `98.6 Nm`).
- **Specification Marquee (`MarqueeBar.jsx`)** — Continuous ticker highlighting 2027 hardware (`5" IPS TFT Display`, `Electronic Cruise Control`, `KQS Quick Shifter`, `IMU Rider Support`, `Radial-Mount Calipers`, `Dunlop Sportmax Q5A`).
- **01 · The Story (`StoryScroll.jsx`)** — Six parallax scroll chapters covering Evolved Sugomi styling, the 948cc In-Line Four, sharp bodywork, chassis agility, connected cockpit, and the 2027 India edition.
- **02 · Performance (`PerformanceSection.jsx`)** — Animated stat counters (`124 PS`, `98.6 Nm`, `9,500 rpm`, `213 kg` Curb Mass, `193 kg` Est. Dry Weight) and secondary mechanical strip.
- **03 · Technology (`FeaturesSection.jsx`)** — 12 interactive feature cards with official detail photography covering the 5” IPS TFT cockpit, Rideology turn-by-turn navigation & voice command, KQS, Electronic Cruise Control, IMU support, radial-mount 4-piston calipers, LED lighting, metal accents, trellis chassis, and Dunlop Sportmax Q5A tyres.
- **04 · Gallery (`ImageGallery.jsx`)** — 12 official 2027 Z900 studio, action, and detail frames with 3D tilt hover lighting.
- **05 · Technical Data (`Specifications.jsx`)** — Complete 2027 India spec grid with animated hero counters and factory measurements.
- **06 · Heritage (`Timeline.jsx`)** — Interactive milestone explorer tracing the Z lineage from the `1972` Z1 to the `2027` Z900 Evolved Sugomi.
- **07 · Riders (`Testimonials.jsx`)** — Owner feedback carousel powered by Swiper.
- **08 · Dealers (`DealerSection.jsx`)** — Interactive Indian showroom search and test-ride booking form.

---

## Tech Stack

| Category | Packages |
| --- | --- |
| **Framework** | React 19, Vite 8 (`@vitejs/plugin-react`) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`), Autoprefixer |
| **Animation & Scroll** | GSAP 3 (`ScrollTrigger`, `ScrollToPlugin`), `@gsap/react`, Lenis, Framer Motion |
| **UI & Carousels** | Swiper 14, React Icons |
| **Linting** | Oxlint |
| **Hosting** | Vercel |

---

## Project Structure

```text
z900/
├── public/
│   ├── favicon.svg
│   ├── hero-video.mp4
│   ├── icons.svg
│   ├── z900-bike.jpg
│   └── images/z900/          # 23 official 2027 Z900 studio, action & feature photos
├── src/
│   ├── App.jsx               # Lenis + GSAP ScrollTrigger setup and page layout
│   ├── index.css             # Theme tokens, typography, and utility classes
│   ├── main.jsx
│   └── components/
│       ├── CustomCursor.jsx
│       ├── DealerSection.jsx
│       ├── FeaturesSection.jsx
│       ├── Footer.jsx
│       ├── HeroSection.jsx
│       ├── ImageGallery.jsx
│       ├── Loader.jsx
│       ├── MarqueeBar.jsx
│       ├── Navbar.jsx
│       ├── PerformanceSection.jsx
│       ├── ProgressBar.jsx
│       ├── Specifications.jsx
│       ├── StoryScroll.jsx
│       ├── Testimonials.jsx
│       └── Timeline.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+` (tested on Node `24.x`)
- **npm**

### Installation

```bash
git clone https://github.com/Patelprince6064/Z900.git
cd Z900
npm install
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run `oxlint` across the codebase |

---

## Deployment

This project is deployed on **Vercel** and connected to the `main` branch of `Patelprince6064/Z900`:

- **Production URL**: https://z900.vercel.app
- **Build Command**: `vite build`
- **Output Directory**: `dist`

To deploy updates manually via the Vercel CLI:

```bash
vercel --prod
```

---

## Disclaimer

This is an unofficial showcase project built for educational and portfolio purposes. All 2027 Kawasaki Z900 specifications, descriptions, and official product photography are referenced from [Kawasaki India](https://www.kawasaki-india.com/en/motorcycles/z/z900-2027.html). Kawasaki and Z900 are trademarks of Kawasaki Motors, Ltd.
