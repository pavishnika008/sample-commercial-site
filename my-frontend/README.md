# HALDEN — Architectural & Real Estate Showcase

An editorial, high-contrast architectural showcase built with **React**, **Vite**, **Tailwind CSS**, **GSAP**, **ScrollTrigger**, and **Lenis**.

## Key Features

- **500vh Pinned HTML Canvas Sequence**: Smooth bi-directional frame scrubbing across **240 WebP frames** on desktop (`1280×720`) and **120 optimized WebP frames** on mobile (`854×480`).
- **Concrete-and-Amber Preloader**: Real-time percentage counter (`000%`–`100%`), architectural drafting grid, and instant Frame 1 render as soon as the first WebP decodes.
- **4-Phase Scroll-Synced Narrative**:
  - `0%–25%` **Demolition**: *"BREAKING OLD GROUND."*
  - `25%–55%` **Foundation & Craft**: *"ENGINEERED FROM THE CORE."*
  - `55%–80%` **Skyscraper Rise at Sunset**: *"SHAPING THE SKYLINE."*
  - `80%–100%` **Street-Level Completion at Night**: *"BUILT FOR MODERN LIVING."*
- **Interactive 3D Portfolio Cards**: Pointer-driven 3D tilt, radial sunset-amber hover glow, SVG elevation schematics, and inspectable specification dossiers for **Commercial Towers**, **Luxury Retail Podiums**, and **Urban Mixed-Use**.
- **Animated Milestone Counters & Blueprint Marquee**: ScrollTrigger-driven counters (`24+ LANDMARKS`, `1.8M SQ. FT.`, `100% ON-TIME DELIVERY`) and a dual-track continuous structural specification marquee.
- **Magnetic Cursor & Accessibility**: Custom SVG scroll-progress ring cursor on fine-pointer devices, progressive lazy-loading with nearest-frame fallback on mobile, and full `prefers-reduced-motion` support.

## Project Structure

```text
my-frontend/
├── public/
│   ├── favicon.svg
│   └── frames/
│       ├── desktop/          # 240 WebP frames (frame_0001.webp .. frame_0240.webp)
│       └── mobile/           # 120 WebP frames (frame_0001.webp .. frame_0120.webp)
├── scripts/
│   └── extract-frames.mjs    # Automated WebP extraction via ffmpeg-static
├── src/
│   ├── components/
│   │   ├── BlueprintMarquee.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroCanvasScrub.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── MagneticCursor.tsx
│   │   ├── MilestonesSection.tsx
│   │   ├── Navbar.tsx
│   │   └── PortfolioSection.tsx
│   ├── data/
│   │   └── haldenData.ts
│   ├── hooks/
│   │   ├── useFrameSequence.ts
│   │   ├── useIsMobile.ts
│   │   └── useReducedMotion.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
└── package.json
```

## Setup & Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Type-check and build for production**

   ```bash
   npm run build
   ```

4. **Preview the production bundle**

   ```bash
   npm run preview
   ```

## FFmpeg Frame Extraction

The hero canvas expects sequential 4-digit padded WebP files:

- Desktop: `public/frames/desktop/frame_0001.webp` through `frame_0240.webp`
- Mobile: `public/frames/mobile/frame_0001.webp` through `frame_0120.webp`

### Option A: Using the included Node script (`ffmpeg-static`)

```bash
npm run extract-frames -- path/to/your-video.mp4
```

### Option B: Using system FFmpeg directly

For a 10-second source video (`1280×720` @ `24 fps`), run:

```bash
# 1. Create output directories
mkdir -p public/frames/desktop public/frames/mobile

# 2. Extract 240 desktop WebP frames (1280x720 @ 24fps)
ffmpeg -y -i path/to/your-video.mp4 \
  -vf "fps=24,scale=1280:720:flags=lanczos" \
  -frames:v 240 -c:v libwebp -quality 84 -preset photo \
  public/frames/desktop/frame_%04d.webp

# 3. Extract 120 mobile WebP frames (854x480 @ 12fps)
ffmpeg -y -i path/to/your-video.mp4 \
  -vf "fps=12,scale=854:480:flags=lanczos" \
  -frames:v 120 -c:v libwebp -quality 76 -preset photo \
  public/frames/mobile/frame_%04d.webp
```

> **Note:** If your source video has a different duration (e.g. `D` seconds), adjust the `fps` filter to `240 / D` for desktop and `120 / D` for mobile so the full timeline maps cleanly to 240 and 120 frames respectively.
