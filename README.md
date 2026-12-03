<div align="center">

<!-- KAWASAKI Z900 HERO BANNER -->
<img src="public/images/z900/studio-rf.jpg" alt="2027 Kawasaki Z900 — Ebony / Metallic Carbon Gray" width="100%" />

<br />

# KAWASAKI Z900

### **EVOLVED SUGOMI · 948CC IN-LINE FOUR · 124 PS**

*An automotive-grade, motion-driven web showcase for the 2027 Kawasaki Z900 (India Edition) — engineered with React 19, Vite 8, Tailwind CSS v4, GSAP ScrollTrigger, Framer Motion, and Lenis.*

<br />

[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-z900.vercel.app-78BE20?style=for-the-badge&logo=vercel&logoColor=050506)](https://z900.vercel.app)
[![React](https://img.shields.io/badge/React-19.2-0B0C0D?style=for-the-badge&logo=react&logoColor=78BE20)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.1-0B0C0D?style=for-the-badge&logo=vite&logoColor=B6FF3C)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-0B0C0D?style=for-the-badge&logo=tailwindcss&logoColor=78BE20)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15_+_ScrollTrigger-0B0C0D?style=for-the-badge&logo=greensock&logoColor=B6FF3C)](https://gsap.com/)
[![Lenis](https://img.shields.io/badge/Lenis-1.3_Smooth_Scroll-0B0C0D?style=for-the-badge&logoColor=78BE20)](https://lenis.darkroom.engineering/)

<p>
  <a href="https://z900.vercel.app"><strong>🌐 Live Deployment</strong></a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="https://github.com/Patelprince6064/Z900"><strong>📦 GitHub Repository</strong></a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="#-website-sections"><strong>📑 Sections</strong></a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="#-getting-started"><strong>🚀 Getting Started</strong></a>
</p>

</div>

---

## 🧭 Table of Contents

- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Project Architecture](#-project-architecture)
- [Website Sections](#-website-sections)
- [Screenshots & Preview](#-screenshots--preview)
- [Animations & User Experience](#-animations--user-experience)
- [Responsive Design](#-responsive-design)
- [Getting Started](#-getting-started)
- [Installation Commands](#-installation-commands)
- [Project Status](#-project-status)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)
- [License](#-license)
- [Acknowledgements](#-acknowledgements)
- [Author / Developer](#-author--developer)

---

## 🏍️ About the Project

The **Kawasaki Z900 Showcase** is a single-page front-end web application built to present the **2027 Kawasaki Z900** supernaked (`Ebony / Metallic Carbon Gray`, India single-seat specification, `₹9,99,000*` ex-showroom) with the visual presence of a flagship automotive launch site.

### Design Philosophy
Guided by Kawasaki's **Sugomi** design language—crouched stance, aggressive silhouette, and raw mechanical precision—the UI pairs a deep carbon-black canvas (`#050506` / `#0B0C0D`) with **Kawasaki Racing Lime** (`#78BE20` / `#B6FF3C`) hairlines, `Bebas Neue` display typography, `Chakra Petch` technical labels, and `Inter` body copy.

### What Makes It Distinct
- **Synchronized Motion Pipeline**: Lenis smooth scrolling drives GSAP `ScrollTrigger` timelines on every frame while Framer Motion handles masked typography and viewport reveals.
- **Zero-Placeholder Product Media**: Powered by local 2027 Z900 studio, cornering action, and component detail photography stored directly in `public/images/z900/`, alongside a full-bleed looping hero video (`public/hero-video.mp4`).
- **Editorial Precision**: Tabular numerals (`tabular-nums`), chamfered `clip-path` buttons, blueprint grid textures, and strict `prefers-reduced-motion` compliance.

---

## ⚡ Key Features

| Area | Implemented Capability | Source |
| --- | --- | --- |
| **Branded Preloader** | Animated `00%–100%` progress bar with radial lime glow before main content fades in | [`Loader.jsx`](src/components/Loader.jsx) |
| **Cinematic Video Hero** | Full-viewport `<video>` background with `poster`, floating lime particles, 3D split title (`AWAKEN THE BEAST`), and audio mute/unmute toggle | [`HeroSection.jsx`](src/components/HeroSection.jsx) |
| **Smooth Scrolling** | Lenis RAF loop synchronized directly to `gsap.ticker` and `ScrollTrigger.update` | [`App.jsx`](src/App.jsx) |
| **Scroll Telemetry Bar** | Fixed top hairline progress indicator scrubbed across total document scroll | [`ProgressBar.jsx`](src/components/ProgressBar.jsx) |
| **Custom Dual-Layer Cursor** | Fine-pointer detection with lag-eased follower ring that scales on interactive hover/press | [`CustomCursor.jsx`](src/components/CustomCursor.jsx) |
| **Interactive Navigation** | Fixed scroll-aware glass navbar with smooth anchor scrolling, mobile drawer, and `Escape`-to-close | [`Navbar.jsx`](src/components/Navbar.jsx) |
| **Scroll-Based Storytelling** | 6 full-screen parallax chapters with left/right alternating scrims and chapter progress rails | [`StoryScroll.jsx`](src/components/StoryScroll.jsx) |
| **Performance Telemetry** | Count-up stat grid (`124 PS`, `98.6 Nm`, `9,500 rpm`, `213 kg`, `193 kg`) and secondary mechanical strip | [`PerformanceSection.jsx`](src/components/PerformanceSection.jsx) |
| **2027 Tech & Feature Grid** | 12 interactive feature cards pairing official component photography with hover elevation | [`FeaturesSection.jsx`](src/components/FeaturesSection.jsx) |
| **3D Tilt Image Gallery** | 12 official studio/action frames with mouse-tracked `rotateX`/`rotateY` tilt and specular light reflection | [`ImageGallery.jsx`](src/components/ImageGallery.jsx) |
| **Full Factory Specs** | Animated hero stat counters and 12-cell specification matrix for the 2027 India model | [`Specifications.jsx`](src/components/Specifications.jsx) |
| **Heritage Timeline** | Interactive milestone switcher (`1972` Z1 → `2027` Z900) with desktop spine and mobile list | [`Timeline.jsx`](src/components/Timeline.jsx) |
| **Rider Testimonials** | Responsive multi-slide Swiper carousel with autoplay, pagination bullets, and prev/next controls | [`Testimonials.jsx`](src/components/Testimonials.jsx) |
| **Dealer Locator & Booking** | Client-side search filter (city/name/postcode), interactive dealer network map pins, and test-ride request form | [`DealerSection.jsx`](src/components/DealerSection.jsx) |

---

## 🛠️ Technology Stack

All dependencies verified directly from [`package.json`](package.json):

| Layer | Technology | Version | Role in Project |
| --- | --- | --- | --- |
| **Core UI** | `react` / `react-dom` | `^19.2.7` | Component architecture and DOM rendering |
| **Build Tool** | `vite` / `@vitejs/plugin-react` | `^8.1.1` / `^6.0.3` | Dev server, HMR, and production bundling |
| **Styling** | `tailwindcss` / `@tailwindcss/vite` | `^4.3.2` | `@theme` design tokens, utility classes, responsive layout |
| **Post-Processing** | `autoprefixer` | `^10.5.2` | CSS vendor prefixing |
| **Scroll & Timelines** | `gsap` (`ScrollTrigger`, `ScrollToPlugin`) | `^3.15.0` | Scrubbed parallax, staggered reveals, counters, scroll bar |
| **React GSAP Hook** | `@gsap/react` | `^2.1.2` | GSAP React integration dependency |
| **Smooth Scroll** | `lenis` | `^1.3.25` | Smooth wheel scrolling linked to GSAP ticker |
| **Declarative Motion** | `framer-motion` | `^12.42.2` | Masked `SplitText` and `Reveal` viewport animations |
| **Carousels** | `swiper` | `^14.0.5` | Rider testimonials slider with autoplay & pagination |
| **Iconography** | `react-icons` | `^5.7.0` | Heroicons (`hi`) and Font Awesome (`fa`) social/UI icons |
| **Audio Utility** | `howler` | `^2.2.4` | Powers standalone `SoundController.jsx` module |
| **Linter** | `oxlint` | `^1.71.0` | Fast static linting (`react` & `oxc` plugins) |

---

## 🧱 Project Architecture

```text
z900/
├── .oxlintrc.json                  # Oxlint rules (react/rules-of-hooks, only-export-components)
├── index.html                      # Entry HTML, metadata, Open Graph tags, Google Fonts
├── package.json                    # Scripts and exact dependencies
├── vite.config.js                  # Vite + React + Tailwind v4 + media asset includes
├── public/
│   ├── favicon.svg                 # Browser tab icon
│   ├── hero-video.mp4              # Full-bleed hero background video
│   ├── icons.svg                   # Icon sprite asset
│   ├── z900-bike.jpg               # Base motorcycle photography asset
│   └── images/z900/                # 23 local 2027 Z900 assets (3 studio, 8 action, 12 feature details)
└── src/
    ├── main.jsx                    # React 19 StrictMode root mount
    ├── App.jsx                     # Lenis + GSAP initialization & numbered section composition
    ├── App.css                     # Template styles (index.css is the active design system)
    ├── index.css                   # @theme tokens, cursor, buttons, typography & reduced-motion rules
    └── components/
        ├── motion/
        │   ├── Reveal.jsx          # Framer Motion directional viewport reveal wrapper
        │   └── SplitText.jsx       # Masked word/character slide-up text reveal
        ├── CustomCursor.jsx        # Fine-pointer custom dot + eased follower ring
        ├── ProgressBar.jsx         # Scroll-scrubbed top hairline indicator
        ├── Loader.jsx              # Initial 00–100% splash screen
        ├── Navbar.jsx              # Fixed header + mobile full-width dropdown menu
        ├── HeroSection.jsx         # Video stage, 3D title reveal, stats, particle emitter, sound toggle
        ├── MarqueeBar.jsx          # Continuous horizontal spec ticker
        ├── StoryScroll.jsx         # Section 01 — 6 parallax chapters
        ├── PerformanceSection.jsx  # Section 02 — Animated performance counters & spec strip
        ├── FeaturesSection.jsx     # Section 03 — 12-card 2027 tech & feature grid
        ├── ImageGallery.jsx        # Section 04 — 12-frame 3D tilt gallery
        ├── Specifications.jsx      # Section 05 — Factory specs matrix & hero counters
        ├── Timeline.jsx            # Section 06 — Interactive 1972–2027 Z-series heritage explorer
        ├── Testimonials.jsx        # Section 07 — Swiper owner review carousel
        ├── DealerSection.jsx       # Section 08 — Dealer filter, map pins & test-ride request form
        ├── Footer.jsx              # Blueprint wordmark backdrop, link grid & scroll-to-top button
        └── SoundController.jsx     # Standalone Howler.js sound panel module (not mounted in App.jsx)
```

<details>
<summary><strong>🔍 Component Responsibility Breakdown</strong></summary>

- **`App.jsx`**: Initializes `Lenis` (`duration: 1.4`, custom exponential easing), binds `lenis.on('scroll', ScrollTrigger.update)` to `gsap.ticker`, renders `Loader` until completion, and orchestrates the 8 numbered sections inside `<main>`.
- **`index.css`**: Defines CSS custom properties inside Tailwind v4 `@theme`, including `--color-bg` (`#050506`), `--color-lime` (`#78be20`), `--color-lime-bright` (`#b6ff3c`), chamfered `.btn-primary` / `.btn-outline`, `.panel`, `.marquee-track`, and `@media (prefers-reduced-motion: reduce)` overrides.
- **`components/motion/Reveal.jsx` & `SplitText.jsx`**: Reusable Framer Motion primitives honoring `useReducedMotion()` so users with reduced-motion OS preferences receive static elements without layout shift.

</details>

---

## 📑 Website Sections

| # | Section | ID | Implemented Functionality |
| :-: | --- | --- | --- |
| — | **Hero** | `#hero` | Fullscreen video (`autoPlay`, `loop`, `playsInline`), audio fallback to muted if browser blocks autoplay, floating lime DOM particles (`MAX_PARTICLES = 20`), `948cc` / `124 PS` / `98.6 Nm` highlights, and smooth-scroll CTAs |
| — | **Marquee** | — | Infinite CSS marquee bar pausing on hover, displaying 2027 highlights |
| `01` | **The Story** | `#story` | Six `100svh` chapters (`SUGOMI`, `IN-LINE FOUR`, `DESIGN`, `AGILITY`, `COCKPIT`, `2027 EDITION`) with scrubbed background parallax and ghost chapter numerals |
| `02` | **Performance** | `#performance` | Scroll-triggered `CountUp` numbers (`124 PS`, `98.6 Nm`, `9,500 rpm`, `213 kg` Curb, `193 kg` Dry) plus a 6-column secondary spec strip (`948 cm³`, `830 mm`, `17.0 L`) |
| `03` | **Technology** | `#features` | 4-column grid of 12 cards covering the 948cc In-Line Four, 5” IPS TFT, Rideology turn-by-turn navigation & voice command, KQS Quick Shifter, Electronic Cruise Control, IMU support, Radial-Mount Brakes, LED lighting, Metal Accents, Trellis Chassis, and Dunlop Sportmax Q5A tyres |
| `04` | **Gallery** | `#gallery` | 12 official 2027 frames in a 3-column grid (lead frame spans `2×2` on `lg`) with mouse-driven 3D tilt and radial spotlight hover |
| `05` | **Technical Data** | `#specifications` | 3-column animated hero stat bar (`124 PS`, `98.6 Nm`, `213 KG`) and 12-item factory spec matrix (`2027` India single-seat model) |
| `06` | **Heritage** | `#timeline` | Interactive milestone viewer (`1972`, `2003`, `2017`, `2020`, `2023`, `2027`) with progress spine, photo preview, and Prev/Next controls |
| `07` | **Riders** | `#testimonials` | Auto-playing 3-column Swiper carousel with owner quotes, mileage badges, and custom prev/next buttons |
| `08` | **Dealers** | `#dealers` | Live city/postcode search across 3 Indian showrooms (`Mumbai`, `Delhi`, `Bangalore`), interactive network map pins synced with the dealer dropdown, and a client-side test-ride request form |

---

## 📸 Screenshots & Preview

All visual previews below reference verified local assets in [`public/images/z900/`](public/images/z900):

<table>
  <tr>
    <td width="50%">
      <img src="public/images/z900/studio-rs.jpg" alt="2027 Z900 Right Profile" />
      <p align="center"><sub><strong>Studio Right Profile</strong> — 2027 Z900 India Single-Seat Silhouette (<code>studio-rs.jpg</code>)</sub></p>
    </td>
    <td width="50%">
      <img src="public/images/z900/action-1.jpg" alt="2027 Z900 Cornering Action" />
      <p align="center"><sub><strong>Gallery Action Frame</strong> — Light, Agile Handling (<code>action-1.jpg</code>)</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="public/images/z900/feat-tft.jpg" alt="5-inch IPS TFT Instrumentation" />
      <p align="center"><sub><strong>5” IPS TFT Cockpit</strong> — Rideology Connectivity &amp; Navigation (<code>feat-tft.jpg</code>)</sub></p>
    </td>
    <td width="50%">
      <img src="public/images/z900/feat-brakes.jpg" alt="Radial-Mount 4-Piston Calipers" />
      <p align="center"><sub><strong>Braking Hardware</strong> — Dual Discs with Radial 4-Piston Calipers (<code>feat-brakes.jpg</code>)</sub></p>
    </td>
  </tr>
</table>

---

## ✨ Animations & User Experience

- **GSAP + Lenis Sync**: `App.jsx` attaches `lenis.raf(time * 1000)` to `gsap.ticker` with `lagSmoothing(0)` so scroll-scrubbed timelines remain locked to smooth scroll velocity.
- **3D Character & Masked Reveals**: `HeroSection` animates 3D rotated character spans (`rotateX: -90 → 0`), while `SplitText` clips words behind `overflow: hidden` masks for crisp editorial entrances.
- **Tactile Card Micro-Interactions**: `FeaturesSection` animates card lift and icon rotation via GSAP hover tweens, and `ImageGallery` computes normalized pointer coordinates for `transformPerspective: 1000` tilt and dynamic radial sheen.
- **Accessibility Safeguards**: Includes a `.skip-link`, ARIA pressed/expanded/live attributes on interactive controls, keyboard `Escape` handling on the mobile menu, and global `@media (prefers-reduced-motion: reduce)` CSS + Framer Motion `useReducedMotion()` support.

---

## 📱 Responsive Design

- **Fluid Sizing**: Section spacing (`--section-y: clamp(5rem, 9vw, 9rem)`), headings (`clamp(2.75rem, 6.5vw, 5.75rem)`), and stats scale smoothly across viewports.
- **Adaptive Grids**:
  - `FeaturesSection`: `1` column (mobile) → `2` columns (`sm`) → `4` columns (`lg`).
  - `ImageGallery`: `1` column → `2` columns (`sm`) → `3` columns (`lg`, with `2×2` hero frame).
  - `Specifications`: `1` column → `2` columns (`md`) → `3` columns (`lg`).
  - `Testimonials`: `1` slide (`<768px`) → `2` slides (`768px`) → `3` slides (`1024px`).
- **Mobile-Specific Layouts**: `Navbar` switches to a full-width blurred dropdown drawer below `md`; `Timeline` switches from a horizontal 6-stop spine to a vertical clickable milestone list below `md`; `CustomCursor` automatically disables on touch/coarse pointers and below `768px`.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `v20+` (verified in this workspace on Node `v24.12.0`)
- **npm** (bundled with Node.js)

### Local Setup

1. **Clone the repository**
2. **Install dependencies**
3. **Start the Vite dev server**
4. **Open** `http://localhost:5173` in your browser

---

## 💻 Installation Commands

```bash
# 1. Clone the repository
git clone https://github.com/Patelprince6064/Z900.git
cd Z900

# 2. Install dependencies
npm install

# 3. Run the development server (Vite HMR)
npm run dev

# 4. Run static linting (Oxlint)
npm run lint

# 5. Build the production bundle into dist/
npm run build

# 6. Preview the production build locally
npm run preview
```

---

## 📌 Project Status

| Component / Area | Current Status | Notes |
| --- | --- | --- |
| **UI, Animations & 2027 Data** | ✅ Implemented & Deployed | Live at [z900.vercel.app](https://z900.vercel.app) |
| **Build & Lint Pipeline** | ✅ Passing | `oxlint` (`0` errors) and `vite build` verified |
| **Dealer Search & Map Pins** | ✅ Implemented (Client-Side) | Uses static showroom data for 3 Indian cities |
| **Test Ride Form** | ⚠️ UI Prototype Only | Updates local `submitted` confirmation state; no backend API |
| **Brochure Download & Footer Links** | ⚠️ UI Placeholders | Brochure button has no file download handler; footer links use `#` |
| **Engine Audio Panel (`SoundController`)** | ⚠️ Unmounted Module | Present in `src/components/SoundController.jsx`; not imported in `App.jsx` |

---

## 🔭 Future Improvements

- Connect the **Test Ride Request** form in `DealerSection.jsx` to a backend endpoint or serverless webhook for real booking persistence and email notifications.
- Wire the **Download Brochure** button in `Specifications.jsx` to an official 2027 Z900 specification PDF asset.
- Replace placeholder `#` anchors in `Footer.jsx` with smooth-scroll section links and external Kawasaki India URLs.
- Apply route/component code-splitting (`React.lazy`) to reduce the main JS bundle size (`~507 kB` minified).
- Add automated unit/E2E tests (e.g., Vitest / Playwright) for dealer search filtering, timeline navigation, and form validation.

---

## 🤝 Contributing

Contributions, visual refinements, and bug fixes are welcome:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feat/your-feature`).
3. Keep code compliant with the project's linter (`npm run lint`) and verify the production build (`npm run build`).
4. Commit your changes with clear, descriptive messages and open a Pull Request against `main`.

---

## 📄 License

No `LICENSE` file is currently included in this repository. All rights remain unspecified until a license is added by the repository owner.

> **Media & Trademark Notice**: 2027 Kawasaki Z900 specifications, descriptions, and product photography are referenced from [Kawasaki India](https://www.kawasaki-india.com/en/motorcycles/z/z900-2027.html) for showcase/portfolio demonstration. *Kawasaki* and *Z900* are trademarks of Kawasaki Motors, Ltd.

---

## 🙏 Acknowledgements

- [Kawasaki India](https://www.kawasaki-india.com/en/motorcycles/z/z900-2027.html) — Official 2027 Z900 specifications and product imagery
- [GSAP](https://gsap.com/) & [Lenis](https://lenis.darkroom.engineering/) — High-precision scroll choreography
- [Framer Motion](https://www.framer.com/motion/) & [Swiper](https://swiperjs.com/) — Typography reveals and responsive carousels
- [Tailwind CSS](https://tailwindcss.com/) & [Vite](https://vite.dev/) — Modern styling tokens and rapid bundling

---

## 👨‍💻 Author / Developer

**Prince Patel**

- GitHub: `https://github.com/<your-github-username>`
- LinkedIn: `https://www.linkedin.com/in/<your-linkedin-handle>`
- Portfolio: `https://<your-portfolio-domain>`
