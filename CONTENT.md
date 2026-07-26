# Atelier — Comprehensive Content, Design System & Architecture Documentation

This document is the authoritative specification of the Atelier landing page: every piece of copy, the visual design system, typography tokens, interactive behavior, WebGL shader mechanics, GSAP animations, and layout architecture.

---

## 1. Design System & Visual Tokens

- **Brand:** Atelier — Paris
- **Design Aesthetic:** Technical dark mode, high-contrast typography, volumetric atmosphere, and skew-based micro-interactions matching the brand slash mark.

### Color Palette
- **Primary Accent (Neon Lime):** `#F3FF0B` — used for eyebrow tags, active states, button hover states, glowing text accents, and spotlight shadows.
- **Page Background:** Dark Slate Teal `hsl(198, 66%, 7%)` — visible when WebGL shader canvas fades on scroll or during transitions.
- **Shader Base Background:** Pitch Black `#000000` (`vec3(0.001, 0.002, 0.004)`) — base for WebGL volumetric light beams.
- **Text Primary:** `#ffffff`
- **Text Secondary / Muted:** `rgba(255, 255, 255, 0.85)` / `rgba(255, 255, 255, 0.6)` / `rgba(255, 255, 255, 0.3)`
- **Subtle Borders:** `rgba(255, 255, 255, 0.1)` / `rgba(255, 255, 255, 0.35)`

### Typography Tokens
- **Headings (`var(--font-heading)`):** `'Clash Grotesk Variable'`, Georgia, serif
  - Style: Uppercase, weight `500`, tracking `-1px` (mobile) / `-1.5px` (desktop), line height `1.05`.
  - Fluid Title Scale: `clamp(2.35rem, 8.5vw, 3.4rem)`.
- **Body & Narrative (`var(--font-body)` / `var(--font-nimbus)`):** `'Nimbus Sans'`, sans-serif
  - Style: Normal weight `400`, tracking `-0.01em`, line height `1.5`–`1.6`.
  - Subtext Scale: `text-sm sm:text-base md:text-[clamp(0.95rem,1.4vw,1.1rem)]`.
- **Eyebrows & Technical Monospace (`var(--font-mono)`):** `ui-monospace`, `SFMono-Regular`, Menlo, Monaco, monospace
  - Style: Uppercase, tracking `widest`, text color `#F3FF0B`.

---

## 2. Page Architecture Overview

1. **Preloader** — Full-screen loading sequence with progress bar morphing into diagonal slash.
2. **Navbar** — Fixed header with brand logo and scroll anchors (`WORK`, `APPROACH`, `CONTACT`).
3. **Hero Section** — Pinned `100vh` section featuring shared WebGL Dithering Shader, interactive centerpiece slash slideshow, and primary CTAs.
4. **Middle Section Container Grid** — Centered `70vw` width grid (`w-[70vw] max-w-[calc(100vw-3rem)] mx-auto`).
5. **Section One: On The Ground (`#work` & `#approach`)** — Features headline, supporting copy, and 3 process steps.
6. **Closing Contact Section (`#contact`)** — Features full-screen Atelier outline SVG with cursor spotlight reveal, bottom-anchored content, and embedded live-clock footer.

---

## 3. Detailed Component & Section Specifications

### 1. Preloader
- **Visuals:** Fullscreen black overlay with loading progress bar.
- **Behavior:** Bar fills to 100%, skews into diagonal slash (`transform: skewX(-35deg)`), turns neon lime `#F3FF0B`, and unlocks Lenis smooth scroll upon completion.

---

### 2. Navbar
- **Height:** `var(--nav-height)` (`80px`), fixed position with backdrop blur.
- **Brand Logo:** Atelier SVG (`aria-label="Atelier Home"`).
- **Navigation Links:**
  - `HOME` (`#top`)
  - `ABOUT` (`#work`)
  - `CONTACT` (`#contact`)

---

### 3. Hero Section

#### Shared Atmosphere Shader (`DitheringShader.jsx`)
- Fixed WebGL canvas mounted behind all sections.
- **Features:** Gaussian mouse field, organic FBM noise light rays, film grain drift, and scroll-driven darkening.
- **Base Color:** Pure black when shader light is active; canvas alpha smoothly fades out on scroll to reveal page background (`hsl(198, 66%, 7%)`).

#### Copy & Content
- **Tag:** `CLOSE TO THE WORK.` (`#F3FF0B`, Nimbus Sans)
- **Title:** `WE PUT [AI icon] [Arrow icon] TO WORK.` (`clamp(2.35rem, 8.5vw, 3.4rem)`, Clash Grotesk Variable)
- **Subtitle:** `Atelier embeds with teams to see how work really happens—then builds AI-native tools that make it better.` (Nimbus Sans)
- **CTA Buttons:**
  - Primary: `START A CONVERSATION`
  - Secondary: `HOW WE WORK`

---

### 4. Section One: On The Ground (`SectionOneGap.jsx`)

#### Container Grid
- Width: `w-[70vw] max-w-[calc(100vw-3rem)] mx-auto`.

#### Header & Title Reveal
- **Eyebrow Tag:** `[ 01 // ON THE GROUND ]` (`#F3FF0B`, monospace)
- **Main Headline Dual-State Behavior:**
  - **Fading Statement (What's wrong — dissolves into blur on scroll):** `THE BRIEF IS NOT THE WORK.`
  - **Staying Statement (What's right — resolves & stays):** `THE WORK SHOWS THE WAY.` (`SHOWS THE WAY.` styled with Clash Grotesk Variable italic & neon lime `#F3FF0B` accent text-shadow glow).
- **Supporting Copy:** `We look past the request to find the workaround, the friction, and what needs to change.`

#### Operational Process Steps (`#approach` anchor)
- **Section Subheader:** `OBSERVE. BUILD. RESHAPE.`

| # | Step Title | Description |
|---|------------|-------------|
| **01** | **SEE THE WORK.** | We embed with the people doing it and find where time, attention, and decisions get lost. |
| **02** | **DESIGN THE LOOP.** | We decide what people should do, what AI should do, and how the two work together. |
| **03** | **PUT IT TO USE.** | We build the smallest useful tool, test it in the real setting, and improve it through use. |

---

### 5. Closing Contact Section (`ClosingContact.jsx`)

#### Content & Footer Integration
- **Heading:** `HAVE WORK WORTH RETHINKING?`
- **CTA Button:** `LET'S TALK`
- **Embedded Footer (`Footer.jsx`):**
  - **Location Label:** `ATELIER — PARIS`
  - **Tagline:** `BUILT CLOSE TO THE WORK`
  - **Social Link:** `LINKEDIN ↗`
