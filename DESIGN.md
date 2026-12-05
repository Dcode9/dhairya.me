# Design System: Dhairya Shah — D'Verse

**Live URL:** https://dhairya-s.me  
**Repository:** `Dcode9/dhairya.me`

## 1. Visual Theme & Atmosphere

An atmospheric dark editorial studio for a young founder and creative technologist building across cinema, artificial intelligence, interactive games, and collaborative software. The surface language pairs warm obsidian charcoal grounds with bone-white typography, crisp architectural hairlines, and a single calibrated burnished-amber accent inspired by Kintsugi golden repair.

- **Density:** Gallery Balanced (4/10) — generous vertical rhythm and clear spatial zones with capped reading measure.
- **Variance:** Offset Asymmetric (7/10) — asymmetric split hero, varied editorial grids, and zero repetitive 3-equal-card rows.
- **Motion:** Fluid Choreography (6/10) — scroll-coupled 3D camera drift around the sculptural volumetric `D`, hardware-accelerated micro-interactions, and full `prefers-reduced-motion` support with a visible motion pause control.

## 2. Color Palette & Roles

All colors are declared as semantic tokens in `:root` inside `src/index.css`. No literal hex or `rgb()` values appear in component stylesheets or markup.

- **Warm Obsidian** (`#0E0E11`) — `--bg-canvas`, primary page background (replaces pure `#000000`)
- **Recessed Basalt** (`#121216`) — `--bg-subtle`, alternating section bands and diagram plates
- **Elevated Carbon** (`#16161B`) — `--bg-surface`, cards, panels, and interactive surfaces
- **Active Slate** (`#1D1D24`) — `--bg-surface-hover`, hover and active surface elevation
- **Bone White** (`#F4F2ED`) — `--ink-primary`, primary headings and body text (>14:1 contrast on canvas)
- **Stone Grey** (`#B3B0A7`) — `--ink-secondary`, supporting copy and descriptions (>7.5:1 contrast on canvas)
- **Ash Grey** (`#827F77`) — `--ink-muted`, quiet metadata and captions (>4.6:1 contrast on canvas)
- **Hairline Chalk** (`rgba(244, 242, 237, 0.10)`) — `--border-hairline`, 1px structural borders and dividers
- **Defined Chalk** (`rgba(244, 242, 237, 0.22)`) — `--border-strong`, interactive borders and active outlines
- **Burnished Amber** (`#D97736`) — `--accent`, sole brand accent (saturation ~68%) for primary CTA fills, active indicators, and focal diagram nodes
- **Lit Amber** (`#E58A4D`) — `--accent-hover`, primary button hover state
- **Obsidian on Amber** (`#0E0E11`) — `--accent-ink`, text on filled accent controls (>7.4:1 contrast)
- **Amber Wash** (`rgba(217, 119, 54, 0.12)`) — `--accent-tint`, subtle highlight surface for active tags and focal schematic nodes
- **Amber Hairline** (`rgba(217, 119, 54, 0.36)`) — `--accent-border`, accent-bordered interactive controls
- **Focus Ring** (`#F4F2ED`) — `--focus-ring`, instant 2px solid `:focus-visible` indicator

## 3. Typography Rules

- **Display:** `Instrument Serif` (`--font-display`) — editorial display headlines at weight 400, tight unitless leading (`1.06`), subtle negative tracking (`-0.015em`), roman throughout (never a single italic word inside a roman heading).
- **Body & UI:** `Plus Jakarta Sans` (`--font-sans`) — clean humanist sans at weights 400–600, base size `1rem` (`16px`), unitless leading `1.6` for prose, measure capped at `62ch`.
- **Technical Metadata:** `IBM Plex Mono` (`--font-mono`) — reserved strictly for URLs, years, coordinates, and technical architecture labels with `tabular-nums`.
- **Wrapping & Rhythm:** `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs, `overflow-wrap: break-word; min-width: 0` on display heads, and sentence-case untracked labels everywhere (no tracked all-caps eyebrows).
- **Banned Faces:** `Inter`, `Space Grotesk`, `Roboto`, `Arial`, `JetBrains Mono`, and generic system serifs.

## 4. Component Stylings

- **Primary Buttons:** Solid Burnished Amber (`--accent`) fill with Obsidian ink (`--accent-ink`), `8px` radius (`--radius-sm`), minimum `44px` height, `0.96` active press scale over `150ms ease-out`, zero outer neon glow.
- **Secondary & Ghost Buttons:** Transparent or Elevated Carbon fill with `1px` Hairline Chalk border, transitioning border and background only under `@media (hover: hover)`.
- **Editorial Panels & Rows:** Flat Elevated Carbon surfaces with `1px` hairline borders (`--radius-md`, `12px`), zero nested cards-inside-cards, and zero chromatic blur or neon shadows.
- **Interactive Whiteboard:** Clean live HTML5 canvas framed by hairline structural chrome (never a hand-drawn macOS/browser window) with accessible 44px SVG tool buttons.
- **Architecture Schematic:** Accessible inline SVG (`role="img"`, `<title>`, `<desc>`) with orthogonal connectors, a 4px spatial grid, hairline borders, and at most one Burnished Amber focal node.
- **Navigation:** Single-row sticky header with `Skip to main content` first in tab order, clean wordmark, sentence-case links, a visible 3D motion pause toggle, and a responsive mobile drawer with `overscroll-behavior: contain`.

## 5. Layout Principles

- **Capped Container:** `max-width: 1200px` centered (`--container-max`), so at 1920px outer gutters expand while reading measure and grids stay composed.
- **Viewport Safety:** `overflow-x: clip` on both `html` and `body` (never `hidden`, never `100vw`), `min-height: 100dvh` on full-height sections, and `scroll-padding-block-start: 5.5rem` to clear the sticky header.
- **Grid Discipline:** CSS Grid with `minmax(0, 1fr)` tracks and asymmetric ratios (`1.35fr / 1fr`, `5fr / 7fr`) collapsing cleanly to a single column below `768px` and holding without overflow down to `320px`.
- **Touch Targets:** Minimum `44px × 44px` hit area on all interactive links and buttons with at least `8px` clearance.

## 6. Motion & 3D Scroll Choreography

- **Scroll-Driven 3D Camera:** The Three.js volumetric `D` scene responds smoothly to normalized page scroll via rAF-damped interpolation, drifting forward and orbiting gently across chapters while settling calmly at each section.
- **Hardware-Accelerated Transitions Only:** Animate exclusively `transform` and `opacity` (plus explicit `color`, `background-color`, `border-color` on hover). Never use `transition: all` or animate `width`, `height`, `top`, or `left`.
- **Reduced Motion & User Control:** `@media (prefers-reduced-motion: reduce)` halts CSS transitions, animations, and 3D scroll/idle movement; a persistent header control lets any visitor pause or resume 3D motion at will (WCAG 2.2.2).
- **Instant First Paint:** No artificial splash/loading screen; all hero content and sections render immediately and remain readable even without JavaScript.

## 7. Anti-Patterns (Banned)

- No pure `#000000` backgrounds or `#FFFFFF` harsh glare
- No purple, violet, or cyan-blue gradients and no neon outer glows
- No custom mouse cursors (`cursor: none` is banned)
- No emoji icons anywhere in navigation, headings, cards, or toolbars
- No eyebrows, tracked all-caps labels, or decorative pulsing status dots
- No middle-dot-joined meta strings or arrows glued to link text
- No fabricated metrics, download counts, star ratings, skill percentage bars, or fake testimonials
- No hand-drawn OS/browser window frames
- No 3-equal-column generic feature card grids
- No "Scroll to explore" filler indicators or AI copywriting clichés ("revolutionize", "unprecedented", "seamless", "next-gen", "elevate")
