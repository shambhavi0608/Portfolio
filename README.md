# Shambhavi Trivedi — 3D Glassmorphism Portfolio

A three-act 3D glassmorphism personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber / Drei**, **Framer Motion**, **GSAP ScrollTrigger**, and **Lenis**.

## Visual Story & Features
1. **Act I — Midnight Indigo Hero**: Deep `#05060f` → `#1b1250` backdrop, vertical volumetric light beam, iridescent **3D Glass Cube** (`RoundedBox` + `MeshTransmissionMaterial`, chromatic aberration, iridescence, custom `Lightformer` `Environment`), mouse parallax, scroll-linked scale/rotation, and dust particles.
2. **Act II — Bright Day-Sky Crystal Cards (About & Skills)**: Sky-blue gradient (`#4aa3f5` → `#cfe6ff`) with soft drifting clouds and frosted-glass cards featuring crosshair grid lines, mono labels, big metrics/indices, and distinct glossy 3D glass crystals (`gem`, `torus`, `globe`, `molecule`, `icosahedron`, `knot`, `octahedron`). **All crystal cards + the Contact crystal share ONE WebGL `<Canvas>` via drei `<View>`** (only 2 WebGL contexts page-wide). Skills cards flip on hover/click to reveal categorized tech lists.
3. **Act III — Dark Warm Premium (Projects, Experience, Credentials, Contact)**: Near-black surfaces with `#f5a54a` warm amber and `#8b7bff` violet glows, 7 tilted overlapping 3D-perspective project cards that straighten and lift on hover, click-to-open detail modal, GSAP ScrollTrigger experience timeline, certifications & achievements, and a glass contact form with a floating glass prism.
4. **Performance & Accessibility**: Adaptive DPR, reduced transmission samples and particles on mobile/low-power devices, WebGL error-boundary & static CSS glass fallbacks, `prefers-reduced-motion` support, adaptive dark/light navbar tint, custom glow cursor (desktop only), keyboard focus rings, Open Graph metadata, and SVG favicon.

## Getting Started
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

Production build:
```bash
npm run build
npm run start
```

## Editing Content
All portfolio text, links, highlights, skills, projects, experience, certifications, and achievements live in one file:

`src/data/portfolio.ts`

Check for clearly marked `TODO` items (LinkedIn URL, Formspree endpoint, GitHub links for missing repos, live demo URLs, and `siteUrl` for Open Graph).

## Replacing the Resume PDF
Replace `public/resume.pdf` with your actual resume PDF keeping the exact same filename. Every **Download Resume** button links directly to `/resume.pdf`.

## Deploying to Vercel
1. Push the repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Use default Next.js settings (`npm run build`, output `.next`).
4. Click **Deploy**.
5. Update `profile.siteUrl` in `src/data/portfolio.ts` with your live Vercel domain.

## Project Structure
```text
src/
├── app/
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── CanvasErrorBoundary.tsx
│   ├── CustomCursor.tsx
│   ├── Navbar.tsx
│   ├── ProjectModal.tsx
│   ├── ScrollProgress.tsx
│   ├── SmoothScroll.tsx
│   └── TiltCard.tsx
├── data/
│   └── portfolio.ts
├── hooks/
│   └── useDeviceCapabilities.ts
├── sections/
│   ├── AboutSection.tsx
│   ├── ContactSection.tsx
│   ├── CredentialsSection.tsx
│   ├── ExperienceSection.tsx
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   ├── ProjectsSection.tsx
│   └── SkillsSection.tsx
└── three/
    ├── CrystalModels.tsx
    ├── CrystalViewport.tsx
    ├── HeroGlassCube.tsx
    └── SharedCrystalCanvas.tsx
```
