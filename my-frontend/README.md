# Monster Energy — Interactive Scroll Showcase

A high-voltage interactive Monster Energy product showcase built with **React**, **Vite**, **Tailwind CSS**, **GSAP + ScrollTrigger**, and **Lenis** smooth scrolling.

## Features

- **Pinned 500vh Canvas Frame Scrubber**: Smoothly scrubs through **240 WebP frames** on desktop (and **120 optimized WebP frames** on mobile) in both forward and backward scroll directions via HTML5 `<canvas>` + GSAP `ScrollTrigger` + `Lenis`.
- **Neon-Green Loading Screen**: Real-time frame preload percentage (`0%–100%`) with priority frame-1 decoding for instant first-frame canvas display.
- **Synchronized Scroll Choreography**: Four synced kinetic beats tied to the rotating can, tab crack/opening effect, liquid explosion burst, and 7-can lineup:
  1. `UNLEASH THE BEAST`
  2. `ICE COLD. ZERO LIMITS.`
  3. `FUEL YOUR FIRE`
  4. `EVERY FLAVOR. ONE ATTITUDE.`
- **Interactive 3D Flavor Cards**: Pointer-tracked 3D perspective tilt, dynamic flavor-matched radial glow spotlights, active flavor inspector, series filters (`ALL`, `CLASSIC`, `ULTRA`, `JUICE`), and `IntersectionObserver` lazy hydration.
- **Animated Stats & Kinetic Marquee**: ScrollTrigger-powered count-up telemetry cards and dual opposing scrolling marquees.
- **Accessibility & Performance**: Full `prefers-reduced-motion` chapter-switcher mode, responsive mobile 120-frame sequence (`854×480`), custom magnetic cursor (fine-pointer only), film grain overlay, and minimal footer.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation & Scroll**: GSAP (`ScrollTrigger`), Lenis
- **Icons**: Lucide React

## Project Structure

```text
my-frontend/
├── public/
│   └── frames/
│       ├── desktop/          # 240 WebP frames (1280x720): frame_0001.webp .. frame_0240.webp
│       └── mobile/           # 120 WebP frames (854x480): frame_0001.webp .. frame_0120.webp
├── src/
│   ├── components/
│   │   ├── AnimatedStats.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── ExploreButton.tsx
│   │   ├── FlavorCard3D.tsx
│   │   ├── FlavorLineup.tsx
│   │   ├── Footer.tsx
│   │   ├── GrainOverlay.tsx
│   │   ├── HeroCanvasScrub.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── MarqueeBand.tsx
│   │   ├── MonsterCanArt.tsx
│   │   ├── MonsterClawLogo.tsx
│   │   └── Navbar.tsx
│   ├── data/
│   │   ├── flavors.ts
│   │   └── stats.ts
│   ├── hooks/
│   │   ├── useFramePreloader.ts
│   │   ├── useIsMobile.ts
│   │   └── useReducedMotion.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Setup & Installation

1. **Navigate to the frontend directory**

   ```bash
   cd my-frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   Open the local URL printed by Vite (typically `http://localhost:5173`).

4. **Build for production**

   ```bash
   npm run build
   ```

5. **Preview production build**

   ```bash
   npm run preview
   ```

6. **Lint check**

   ```bash
   npm run lint
   ```
