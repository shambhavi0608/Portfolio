# 3D Glassmorphism Portfolio Redesign Plan — Shambhavi Trivedi

## Page Story & Visual Direction
A three-act scroll-driven atmosphere crafted from the visual direction references (original copy, layout, and branding):
1. **Act I — Midnight Indigo Hero (Dark)**: `#05060f` → `#1b1250` deep indigo backdrop with a soft vertical volumetric light beam from the top centre. Large left-aligned `Sora` headline, muted subtitle, lilac gradient pill CTA (`View Projects`) + ghost button (`Download Resume`), minimal glass top navbar. Right side features a large iridescent **glass cube** (`RoundedBox` + `MeshTransmissionMaterial` with chromatic aberration, thickness, iridescence, anisotropic blur, and `Lightformer` `Environment`).
2. **Act II — Frosted Glass Day-Sky (Light)**: Smooth transition into bright sky-blue (`#4aa3f5` → `#9cd0ff` → `#cfe6ff`) with soft atmospheric cloud layers. **About highlight cards** and **Skills crystal cards** sit as frosted glass panels (`backdrop-blur`, 1px translucent white border, faint crosshair grid lines) with mono label top-left, big index/metric top-right, central **3D glass crystal object**, and light-weight display title bottom-left. Hover/click flips/reveals categorized skills inside each card. All crystal objects render through **one shared WebGL `<Canvas>` using drei `<View>`** (keeping total WebGL contexts to 2 page-wide).
3. **Act III — Dark Warm Premium (Dark + Amber Glow)**: Smooth return to `#07070d` with warm `#f5a54a` amber and subtle `#8b7bff` violet accents. **Projects** display 7 tilted, overlapping 3D-perspective cards that straighten, glow, and lift on hover, opening a smooth detail modal on click. Followed by the **Experience** scroll-linked vertical timeline, **Certifications & Achievements**, **Contact** glass form with a floating glass crystal, and **Footer**.

## Typography & Palette
- **Headings**: `Sora` (tight tracking, bold hero, light-weight crystal card titles)
- **Body**: `Inter`
- **Labels / Mono**: `JetBrains Mono`
- **Colors**: `#05060f`, `#1b1250`, `#8b7bff`, `#ff7ad9`, `#22d3ee`, `#4aa3f5` → `#cfe6ff`, `#f5a54a`

## Folder Structure
- `src/data/portfolio.ts` — Single source of truth for all content (CGPA `9.69/10`, 7 projects, 6 skill cards covering all 7 skill groups, 5 experience roles, 6 certifications, 2 achievements, `TODO` placeholders).
- `src/three/`
  - `HeroGlassCube.tsx` — Iridescent `MeshTransmissionMaterial` cube, `Lightformer` environment, mouse parallax, scroll-linked scale/rotation, floating dust particles.
  - `CrystalModels.tsx` — Reusable glass crystal geometries (torus/wheel, linked-sphere molecule, wireframe globe, icosahedron, octahedron, torus knot, faceted prism).
  - `SharedCrystalCanvas.tsx` — Single shared `<Canvas>` with drei `<View.Port />` rendering all About/Skills/Contact 3D objects in one WebGL context.
- `src/components/` — `Navbar.tsx` (adaptive dark/sky glass tint), `ScrollProgress.tsx`, `CustomCursor.tsx`, `SmoothScroll.tsx`, `TiltCard.tsx`, `ProjectModal.tsx`, `CanvasErrorBoundary.tsx`.
- `src/sections/` — `HeroSection.tsx`, `AboutSection.tsx`, `SkillsSection.tsx`, `ProjectsSection.tsx`, `ExperienceSection.tsx`, `CredentialsSection.tsx`, `ContactSection.tsx`, `Footer.tsx`.
- `public/resume.pdf` — Updated placeholder PDF.

## Performance & Accessibility Trade-offs
- **Single shared `<Canvas>` + `<View>`** for crystal cards prevents WebGL context exhaustion.
- **Adaptive transmission quality**: On desktop `MeshTransmissionMaterial` uses full refraction (`samples: 6`, `resolution: 512` for Hero cube). For the small crystal cards inside `<View>`, we use physically-based `MeshPhysicalMaterial` (`transmission`, `ior`, `iridescence`, `clearcoat`, `envMapIntensity`) so 10+ simultaneous crystals stay silky at 60 FPS with gorgeous glass refraction and edge sheen!
- **Mobile & low-power fallback**: Lower DPR (`1–1.25`), fewer particles, lower transmission samples (`samples: 3`, `resolution: 256`), and static CSS glass fallback when WebGL is disabled or `isLowPower` is true.
- **`prefers-reduced-motion`**: Respected globally across CSS, Framer Motion, Lenis, GSAP, custom cursor, and 3D rotation.

## Browser Verification Checklist
1. Hero iridescent glass cube renders with refraction, light beam, mouse tilt, and scroll reaction.
2. Bright sky transition + About highlight crystal cards (real data only: `9.69/10`, `07`, `06`, `50+`) render cleanly.
3. Skills 6 frosted-glass crystal cards render their distinct 3D objects in the single shared Canvas and flip/reveal skills on hover/click.
4. Projects dark amber section renders all 7 overlapping tilted cards, straightens/lifts on hover, and opens modal on click.
5. Experience timeline, Certifications & Achievements, Contact glass form + floating glass object, and Footer render cleanly.
6. Mobile layout (`390x844`), zero horizontal overflow, zero console errors/warnings.
