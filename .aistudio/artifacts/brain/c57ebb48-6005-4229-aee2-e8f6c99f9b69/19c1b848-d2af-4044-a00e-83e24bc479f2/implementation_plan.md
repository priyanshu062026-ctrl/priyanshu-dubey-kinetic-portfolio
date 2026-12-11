# Priyanshu Dubey — High-Craft Kinetic Portfolio

An Awwwards-grade, scroll-choreographed monochrome portfolio for **Priyanshu Dubey** (Frontend Developer & Founder of **PriD Labs**, 2 years experience), faithfully executing all seven seamless motion sequences from the reference video using Lenis smooth scrolling, GSAP ScrollTrigger timelines, a true Three.js/WebGL vertex-bent 3D ribbon carousel, and Motion stateful UI transitions.

## User Review & Critical Decisions

> [!IMPORTANT]
> Your Phase 1 answers have been locked into the blueprint below. Because live web indexing only surfaces summary metadata for `prid-labs.vercel.app/infra` (and you selected custom services & contact links), we have prepared a cohesive **PriD Labs** default dataset grounded in your real studio identity (Purulia, India · PriD Labs · Catchy World · `priyanshu062026@gmail.com`) and isolated it in one centralized portfolio data configuration so every title, project URL, service, and social link can be edited in seconds. If you would like specific project names from `/infra` or exact social handles swapped in before we write code, share them now; otherwise click **Proceed** to build.

- **Brand & Preloader Wordmark (Confirmed)**: Preloader greeting and wordmark centered on **PRIYANSHU DUBEY** (`WELCOME · PRIYANSHU DUBEY PORTFOLIO` in the preloader sequence, crisp `PRIYANSHU.` wordmark in the sticky top bar and monumental footer credit).
- **Editorial Artwork Source (Confirmed)**: Bespoke high-contrast monochrome editorial imagery generated via `generate_image` (backlit rim-lit silhouette portrait, woodcut swirling starry night with gothic spires, volumetric diagonal spotlight figure, and featured editorial visual plates), backed by zero-broken-image fallbacks and sharp procedural UI showcase canvases.
- **Experience Timeline (Confirmed)**: Centered on **Priyanshu Dubey — Frontend Developer (2 Years Experience, 2024–2026)**, spanning your foundations in Frontend Architecture & UI Systems (`2024 — 2025`, PriD Labs / Independent) and Frontend Tech Lead & Design Systems (`2025 — PRESENT`, PriD Labs & Catchy World).
- **Featured & WORKS '26 Projects (Default Ready to Customize)**: Grounded in **PriD Labs Infrastructure & Digital Systems** (`https://prid-labs.vercel.app/infra`), featuring 6 curated showcase builds across Infrastructure Systems, Creator Portfolios, Brand Interfaces, and Web Applications, each linking out to live previews/case study modals.
- **Services & Footer Contact Links (Default Ready to Customize)**: Defaults to **Frontend Engineering**, **UI/UX & Design Systems**, **Interactive Web & Motion**, and **Landing Page Architecture**, paired with your email (`priyanshu062026@gmail.com`), PriD Labs Infra link, GitHub, LinkedIn, X/Twitter, and Instagram—plus a functional Contact Inquiry modal.

---

## 1. Overview & Core Concept

- **What It Does**: Delivers a continuous, 60fps cinematic scroll journey across seven alternating light (`#F4F4F2`) and obsidian (`#0B0B0B`) editorial chapters—opening with an organic radial sine-wave SVG preloader, flowing through a parallax backlit hero, a split-title portal expansion into a volumetric spotlight stage, a pinned horizontal career timeline, an interactive WebGL vertex-curved 3D project carousel, a hexagonal-orbit-to-vertical-feed showcase morph, an inverting black-on-light services accordion, and an edge-to-edge monumental footer.
- **Target Audience / Persona**: Hiring managers, design directors, founders, and freelance clients evaluating Priyanshu Dubey's craft in frontend engineering, motion choreography, and high-impact web interfaces.
- **Key Value**: Demonstrates technical command (GLSL shaders, GPU-composited scroll scrubbing, responsive matchMedia degradation, accessible reduced-motion support) directly through the portfolio experience itself rather than static text claims.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Sequence 1 — Organic Waveform Preloader (`0:00–0:02`)**: Scroll is locked via Lenis on a pitch-black `#0B0B0B` stage. A centered `WELCOME` micro-caption and bold `PRIYANSHU DUBEY` / `PORTFOLIO` lockup sits inside an 8-lobe radial sine-wave SVG ring (`strokeWidth="1.5"`). The white stroke traces closed (`0.0s–0.9s`) while rotating `+18°`, retracts out (`0.9s–1.4s`) as a crisp terminal period pops into place (`back.out(1.7)`), then lifts upward (`yPercent: -100`) to unlock scroll and trigger the Hero entrance stagger.
2. **Sequence 2 — Editorial Silhouette Hero (`0:02–0:03`)**: Light alabaster `#F4F4F2` viewport with a clean 3-zone sticky top navigation (`PRIYANSHU.` wordmark left, single-line uppercase anchor links center, `LET'S TALK` action right—all smooth-scrolling via Lenis). Center stage features stacked monumental display typography (`EXPLORE MY` / `PORTFOLIO`) layered *behind* a bespoke high-contrast backlit monochrome silhouette portrait with a smooth bottom alpha mask. Corner metadata grounds the frame (`PURULIA, INDIA · 2026` bottom-left; short Frontend Developer bio + discipline list bottom-right). Scrubbed scroll exit creates differential parallax (`headline y: -80px`, `portrait y: -30px`).
3. **Sequence 3 — Split-Title Portal Expansion ("ABOUT ME", `0:03–0:08`)**: Full-viewport pinned dark stage backed by a bespoke monochrome woodcut swirling starry-sky & gothic spire illustration. A centered `240×300px` rounded dark portal sits beneath split white `ABOUT` / `ME` headings. Scrolling scrubs three phases:
   - *Phase A*: `ABOUT` translates left (`-32vw`) and `ME` translates right (`+32vw`) as the inner scrim clears to reveal the dramatic backlit figure under a top-right diagonal volumetric light beam.
   - *Phase B*: The portal expands seamlessly via GPU-composited `clip-path: inset(...)` to full-bleed `100vw × 100vh` while `ABOUT` / `ME` fade away.
   - *Phase C*: Four peripheral editorial blocks stagger in: top-left manifesto, top-right availability tag (`2 YRS EXP · FRONTEND DEV`), bottom-left 3-line biography, and bottom-right primary/secondary action buttons (`LET'S CONNECT` opening the inquiry modal + `PRID LABS INFRA ↗`).
4. **Sequence 4 — Pinned Horizontal Experience Timeline ("WHERE I'VE BEEN", `0:08–0:11`)**: Deep obsidian `#0B0B0B` pinned horizontal track with a thin top progress hairline (`CAREER & FOUNDATIONS`) and interactive bottom-left track filter/jump indicators (`JOURNEY`, `FREELANCE`). Dual-speed horizontal layers run in parallel: an oversized low-contrast typographic depth track (`0.55x` speed) gliding behind full-width `1.0x` foreground panels (Intro panel + `2024–2025` Frontend Developer & UI Systems + `2025–2026` Frontend Tech Lead at PriD Labs), each with a crisp 3-column metadata grid (`HIGHLIGHTS`, `CORE STACK`, `DELIVERABLES`).
5. **Sequence 5 — Interactive 3D Vertex-Bent Curved Ribbon Carousel (`0:11–0:18`)**: Returns to `#F4F4F2` alabaster (`FEATURED PROJECT` top-left, `LANDING PAGES` bottom-left). A dedicated Three.js / React Three Fiber WebGL canvas renders subdivided project planes (`32×32` segments) deformed by a custom GLSL vertex shader along a concave cylindrical arc (`pos.z += cos(worldX * bendStrength) * curveRadius`) plus velocity-reactive wave tilt (`lerp 0.08`). Users can drag horizontally with grab/grabbing cursors, scroll horizontally via trackpad/buttons, click flanking cards to snap center, or click the active card to inspect its full case study modal. Beneath the canvas, a centered Motion `AnimatePresence` caption syncs live with `activeIndex`.
6. **Sequence 6 — Hexagonal Orbit → Vertical Sticky Showcase Morph (`0:18–0:25`)**: Three-column editorial stage on `#F4F4F2`.
   - *Phase A (Pinned Morph)*: Six `16:10` PriD Labs project cards start arranged radially at `θ = i * 60°` around a centered `WORKS '26` title, rotated tangentially (`θ + 90°`). Scrubbing smoothly interpolates `(x, y, rotation, scale)` directly into a centered upright vertical feed while `WORKS '26` fades out and the Left Rail sticky title enters.
   - *Phase B (Vertical Feed)*: As each card crosses viewport center, the sticky Left Rail title slides vertically inside an overflow mask, the Right Rail interactive index highlights and supports smooth-scroll jumping to any project, and off-center cards subtly recede (`scale: 0.94, opacity: 0.65`). Clicking any card opens the high-resolution project preview modal.
7. **Sequence 7 — Inverting Services Accordion & Monumental Footer (`0:25–0:28`)**: Centered `THE SERVICES I PROVIDE` header above a clean `max-w-3xl` stack of rounded-2xl service rows. Clicking any row smoothly inverts its surface via Motion layout animation from light hairline-bordered alabaster to pitch-black `#0D0D0D` with pure white typography, revealing the description, dot-separated deliverables (zero cluttered pills), and an `INQUIRE ↗` button that pre-fills the Contact modal with the selected service. Directly beneath sits the full-bleed `#0B0B0B` monumental footer featuring edge-to-edge `LET'S TALK`, interactive outline social buttons + solid white `CONTACT ME` button, and a crisp bottom hairline copyright bar (`© 2026 PRIYANSHU DUBEY · PRID LABS`).

### Visual Identity & Theme

- **Aesthetic Direction**: High-craft Swiss-editorial monochrome kinetic portfolio—contrast, negative space, precision alignment on a 4px/8px grid, and fluid motion carry the entire experience with zero neon glows, zero rainbow gradients, and zero SaaS badge clutter.
- **Color Palette & Mood**:
  - `--bg-light`: `#F4F4F2` (Warm Alabaster — Hero, 3D Carousel, Works '26, Services)
  - `--bg-obsidian`: `#0B0B0B` (Deep Obsidian — Preloader, About Spotlight Stage, Experience Timeline, Footer)
  - `--surface-dark`: `#141414` (Elevated dark cards, modal surfaces, secondary dark controls)
  - `--ink-dark`: `#121212` (Primary light-canvas typography & high-contrast inverted panels)
  - `--ink-light`: `#F5F5F5` (Primary dark-canvas typography, optical weight compensation)
  - `--ink-muted`: `#737373` (Subdued metadata, inactive indices, quiet descriptions)
- **Typography & Hierarchy**:
  - **Display & UI Sans**: `Plus Jakarta Sans` (weights 400, 500, 600, 700, 800) with tight negative tracking (`-0.04em` to `-0.06em`) on monumental headlines (`clamp(3.5rem, 10vw, 9rem)`) and `text-wrap: balance` to eliminate orphan words.
  - **Monospace Technical Accent**: `JetBrains Mono` strictly for tabular indices, year ranges (`tabular-nums`), and micro-coordinates (`+0.12em` tracking).
- **Interactive Feedback & Motion**:
  - All routine hover/focus states settle in `≤ 200ms` (`cubic-bezier(0.16, 1, 0.3, 1)`).
  - Strictly GPU-composited scroll scrubs (`transform`, `opacity`, `clip-path`).
  - Full `prefers-reduced-motion: reduce` bypass (skips preloader delay, disables scroll-jack pins, renders crisp static layouts).
  - Responsive `gsap.matchMedia()` below `768px` degrades horizontal scroll-jacking and the hexagonal orbit into clean touch-friendly vertical card sequences while keeping the WebGL ribbon touch-draggable and the inverting accordion intact.

---

## 3. Key Product Decisions & Trade-Offs

- **Strict Motion Engine Separation**:
  - *Chosen Approach*: Lenis drives global smooth wheel inertia synced directly to `gsap.ticker` (`lagSmoothing(0)`); GSAP + ScrollTrigger owns all scroll-scrubbed timelines and pinning (with strict `gsap.context()` cleanup for React StrictMode safety); Three.js (`@react-three/fiber`) powers Section 5's true vertex-bent 3D ribbon; Motion (`motion/react`) handles component state transitions (preloader period pop, carousel caption swaps, inverting services accordion, case study & contact modals).
  - *Why*: Eliminates competing animation loops, avoids ScrollTrigger desyncs on resize/StrictMode remounts, and keeps frame times solidly within 16.6ms.
  - *Alternatives Considered*: Pure CSS scroll-driven animations or Framer Motion `useScroll` for pinning (rejected due to weaker cross-browser pin-spacer reliability and lack of true horizontal scrub-locking).
- **True GLSL Vertex Deformation + Software-WebGL Guard**:
  - *Chosen Approach*: Build Section 5 with `PlaneGeometry(width, height, 32, 32)` and a custom `ShaderMaterial` computing concave cylindrical Z-bend and drag-velocity tilt in world space, using crisp `CanvasTexture` + generated editorial textures (`SRGBColorSpace`, max anisotropy) and a WebGL renderer probe (`isSoftwareGl`) to cap DPR cleanly on software renderers without changing scene geometry.
  - *Why*: Delivers the genuine curved ribbon geometry visible in the reference video (`0:11–0:18`) while remaining fast and resilient across both hardware GPUs and software WebGL environments.
  - *Alternatives Considered*: Flat CSS `perspective` + `rotateY` cards (explicitly rejected as visually flat and non-curved).
- **GPU-Composited Portal Expansion (`clip-path: inset`)**:
  - *Chosen Approach*: Render the Section 3 spotlight figure full-bleed inside the pinned viewport and animate a GPU-composited `clip-path: inset(top right bottom left round radius)` mask (synced with a crisp border overlay) from the centered `240×300px` card out to `inset(0% 0% 0% 0% round 0px)`.
  - *Why*: Avoids expensive layout thrashing from animating `width`/`height` while keeping the inner volumetric spotlight image completely distortion-free at 60fps.
- **Bespoke Artwork Generation Batch (5 Priority Assets) + Procedural UI Plates**:
  - *Chosen Approach*: Generate 5 bespoke monochrome editorial assets in a single parallel `generate_image` batch (Hero backlit silhouette portrait, Woodcut starry sky + gothic spires backdrop, Volumetric top-right diagonal spotlight figure, and 2 editorial project hero plates) while rendering the remaining technical/infra interface showcases via high-resolution procedural Canvas/SVG UI plates so all 6 Carousel and 6 WORKS '26 items have unique, crisp, zero-404 visuals.
  - *Why*: Stays well within platform image generation limits, guarantees editorial cohesion matching the video's monochrome mood, and prevents broken external image URLs.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                       PORTFOLIO DATA & THEME LAYER                      │
│   Centralized Portfolio Config (Identity, Timeline, PriD Labs Infra     │
│   Projects, Services, Social Links)  +  Monochrome Design Tokens        │
└───────────────────────────────────┬─────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼─────────────────────────────────────┐
│                   APP SHELL & MOTION ORCHESTRATOR                       │
│  ┌──────────────────────┐   ┌───────────────────────┐   ┌────────────┐  │
│  │ Lenis + GSAP Ticker  │◄─►│ Reduced-Motion &      │   │ Active     │  │
│  │ Smooth Scroll Hook   │   │ Preloader Gate State  │   │ Modals     │  │
│  └──────────────────────┘   └───────────────────────┘   │ (Project / │  │
│                                                         │  Contact)  │  │
└───────────────────────────────────┬─────────────────────┴─────▲──────┘  │
                                    │                           │         │
┌───────────────────────────────────▼───────────────────────────┴─────────┐
│                    SEVEN CHOREOGRAPHED PAGE SEQUENCES                   │
│                                                                         │
│  [1] Organic Waveform Preloader (Fixed overlay, SVG stroke sequence)    │
│  [2] Sticky 3-Zone Header + Editorial Silhouette Hero (Parallax exit)   │
│  [3] Split-Title Portal Expansion ("ABOUT ME" -> Spotlight Stage)       │
│  [4] Pinned Horizontal Timeline ("WHERE I'VE BEEN" dual-speed layers)   │
│  [5] 3D Vertex-Bent Ribbon Carousel                                     │
│       └── Dedicated R3F WebGL Canvas (Custom GLSL ShaderMaterial)       │
│           + Synced Caption & Prev/Next/Dot Controls                     │
│  [6] Hexagonal Orbit -> Vertical Sticky Showcase ("WORKS '26")          │
│       └── Left Sticky Title | Center 6-Card Stage | Right Sticky Index  │
│  [7] Inverting Services Accordion (Motion Layout) + Monumental Footer   │
└─────────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **`PortfolioIdentity`**: Brand lockup (`WELCOME PRIYANSHU DUBEY PORTFOLIO`, `PRIYANSHU.`), location (`Purulia, India`), year (`2026`), hero headline lines, disciplines, About manifesto & bio, availability status, and `prid-labs.vercel.app/infra` CTA target.
- **`ExperienceEntry[]`**: Career milestones with `id`, `category` (`JOURNEY` | `FREELANCE`), `period`, `watermarkLabel`, stacked `roleLines`, `summary`, and 3-column structured metadata (`highlights`, `coreStack`, `deliverables`).
- **`ProjectShowcaseItem[]`**: Shared typed dataset feeding both Section 5 (3D Curved Ribbon Carousel) and Section 6 (`WORKS '26` Hexagonal → Vertical Showcase), storing `id`, `title`, `category`, `year`, `role`, `summary`, `stack`, `metrics`, `liveUrl` (`https://prid-labs.vercel.app/infra` or specific build URL), and visual artwork descriptor (generated editorial image or high-res procedural UI mockup theme).
- **`ServiceItem[]`**: Accordion entries with `id`, `index`, `title`, `summary`, `deliverables[]`, and inquiry subject tag.
- **App-Level UI State**:
  - `preloaderDone: boolean` (unlocks Lenis scroll + triggers `ScrollTrigger.refresh()` and Hero stagger).
  - `activeProjectModal: ProjectShowcaseItem | null` (full-screen monochrome editorial case study viewer with ESC/close support).
  - `contactModalState: { open: boolean; prefilledService?: string }` (working interactive inquiry form with client-side validation, instant confirmation state, and direct `mailto:priyanshu062026@gmail.com` fallback).

### Interactive Component & State Mapping

| Interaction | Trigger | State / Motion Behavior |
| :--- | :--- | :--- |
| Top Nav Anchor Click | Click `HOME`, `ABOUT ME`, `EXPERIENCE`, `PROJECTS`, `WORKS`, `SERVICES` | Calls `lenis.scrollTo(target)` cleanly (accounting for ScrollTrigger pinned offsets) |
| About Stage CTAs | Click `LET'S CONNECT` or `PRID LABS INFRA ↗` | Opens Contact Inquiry modal or opens `https://prid-labs.vercel.app/infra` in a new tab |
| Experience Timeline Pills | Click `JOURNEY` / `FREELANCE` indicator | Smoothly scrolls the pinned timeline directly to the corresponding milestone progress offset |
| 3D Curved Ribbon Drag / Wheel / Click | Pointer drag, horizontal wheel, Prev/Next buttons, or dot indicators | Updates target scroll offset with damped velocity (`lerp 0.08`), bends shader vertices dynamically, snaps to nearest card on release, syncs `activeIndex` caption, and opens Case Study modal on active card click |
| WORKS '26 Right Rail Index | Click any of the 6 project links | Smoothly scrolls the vertical feed to bring that card into viewport center and updates the sticky Left Rail title |
| Services Accordion Row | Click row or `INQUIRE ↗` | Toggles expanded inverted pitch-black state via Motion layout transition; `INQUIRE ↗` opens Contact modal pre-populated with that service |
| Footer Social & Contact Buttons | Click social links or `CONTACT ME` | Opens external profile links cleanly; `CONTACT ME` opens the interactive inquiry drawer/modal with validation and submission feedback |
