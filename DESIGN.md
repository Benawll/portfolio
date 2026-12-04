---
version: 1.0
name: benjamin-pequin-editorial-portfolio
description: >
  Swiss editorial Paper/Ink (Light) & Organic Charcoal (Dark) design system for
  Benjamin PEQUIN's Computer Science, Data Engineering, Full-Stack & Applied AI
  portfolio. Built around warm parchment (#f5f2eb) / charcoal (#111110),
  high-contrast ink, WCAG-AA Terracotta Ink (#b23c24 / #e36f55) and Botanical
  Tech Sage (#2d6a4f / #4e9a74), paired with Instrument Serif display
  typography, Plus Jakarta Sans body copy, and JetBrains Mono tabular metrics.

colors:
  light:
    bg: "#f5f2eb"
    surface: "#ece8df"
    fg: "#141413"
    fg-muted: "#5e5b54"
    border: "#d8d3c8"
    accent: "#b23c24"         # 5.27:1 on bg, 4.82:1 on surface (WCAG AA)
    accent-tech: "#2d6a4f"    # 5.72:1 on bg, 5.23:1 on surface (WCAG AA)
  dark:
    bg: "#111110"
    surface: "#1a1a18"
    fg: "#f2efe9"
    fg-muted: "#9e9a90"
    border: "#2b2a27"
    accent: "#e36f55"         # 6.00:1 on bg, 5.54:1 on surface (WCAG AA)
    accent-tech: "#4e9a74"    # 5.58:1 on bg, 5.14:1 on surface (WCAG AA)

typography:
  display: "'Instrument Serif', Georgia, 'Times New Roman', serif"
  sans: "'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
  mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
  floors:
    functional-ui-min: "12px"
    body-min: "14px"
    body-default: "16px"
---

# DESIGN.md — Benjamin PEQUIN Editorial Portfolio

## 1. Visual Thesis & Identity

This portfolio reads like a **Swiss technical monograph printed on warm rag paper** (Light mode, default) with an inverted **organic charcoal studio edition** (Dark mode, manual toggle persisted in `localStorage`).

- **Voice**: Factual, measured, honest engineering — zero hype, zero fake metrics, zero stock photography.
- **Structure**: Hairline Swiss grid (`1px solid var(--border)`), crisp rectangular frames (`border-radius: 0`), generous vertical rhythm (`py-24 lg:py-32`), and tabular mono figures (`font-variant-numeric: tabular-nums`).
- **Two-tone semantic accent discipline**:
  - **Terracotta Ink (`--accent`)**: editorial emphasis, active navigation state, primary interactive affordance on hover, scroll progress bar, focus outlines.
  - **Tech Sage (`--accent-tech`)**: live availability indicator, verified industry/academic proof tags, validated engineering context.
  - Never introduce a third hue (no blue/purple gradients, no neon glows).

---

## 2. Color Tokens & Contrast Contract

All components (including inline SVGs such as `ArchitectureDiagram.tsx`) **must** consume CSS custom properties from `src/styles/globals.css` (`--bg`, `--surface`, `--fg`, `--fg-muted`, `--border`, `--accent`, `--accent-tech`). Hardcoded light-mode hex values inside components are forbidden.

| Token | Light (`:root`) | Dark (`[data-theme='dark']`) | Min Contrast vs `--bg` / `--surface` |
|---|---|---|---|
| `--bg` | `#f5f2eb` | `#111110` | Canvas |
| `--surface` | `#ece8df` | `#1a1a18` | Subtle elevation / alternating band |
| `--fg` | `#141413` | `#f2efe9` | ≥ 15:1 |
| `--fg-muted` | `#5e5b54` | `#9e9a90` | ≥ 5.5:1 (never apply `< 1` opacity on `--fg-muted`) |
| `--border` | `#d8d3c8` | `#2b2a27` | 1px Swiss hairline dividers |
| `--accent` | `#b23c24` | `#e36f55` | ≥ 4.8:1 (WCAG AA everywhere) |
| `--accent-tech` | `#2d6a4f` | `#4e9a74` | ≥ 5.1:1 (WCAG AA everywhere) |

---

## 3. Typography & Legibility Floors

1. **Display (`Instrument Serif`, 400)**:
   - `.display-hero`: `clamp(2.5rem, 5.4vw, 5.75rem)`, `line-height: 0.98`, `letter-spacing: -0.025em`, `text-wrap: balance`.
   - `.display-section`: `clamp(2.125rem, 4.2vw, 4.25rem)`, `line-height: 1.0`, `letter-spacing: -0.025em`, `text-wrap: balance`.
   - Use italic sparingly (a single editorial inflection phrase, never full multi-sentence copy).
2. **Body (`Plus Jakarta Sans`, 400 / 500 / 600)**:
   - Default `16px`, `line-height: 1.6`, `text-wrap: pretty` to eliminate orphan single-word stragglers.
   - Maximum measure `65ch` (`max-w-2xl` / `max-w-3xl`).
3. **Technical / Metadata (`JetBrains Mono`, 400 / 500)**:
   - Always use `.font-mono-metric` (`font-variant-numeric: tabular-nums`) for dates, indices, counts, and KPIs.
   - **Strict Floor**: No functional UI text, tag, badge, caption, or table label below **`12px` (`text-xs`)**. Never use `text-[10px]` or `text-[11px]` for readable content.
   - **Uppercase Limit**: Never apply `uppercase` to strings longer than ~45 characters. Keep eyebrows short and scannable.

---

## 4. Layout, Geometry & Responsive Rules

- **Container**: `max-w-7xl mx-auto px-6 lg:px-10`.
- **Sharp Editorial Geometry**: Zero pill buttons (`rounded-full` is reserved exclusively for the `8px` live availability dot). Hairline `1px` borders define every card, frame, and matrix cell.
- **No Nested Cards**: Avoid card-inside-card boxing. Use hairline `divide-y` / `divide-x` grids on `--bg` or `--surface/40`.
- **Responsive Bar (`390px` mobile to `1440px+` desktop)**:
  - Zero horizontal overflow (`scrollWidth <= innerWidth` at all scroll positions).
  - Touch targets ≥ `40px` height on mobile; sticky left indices collapse cleanly above content on `< lg`.
- **Bilingual Parity (`FR` / `EN`)**: Every new string, aria-label, caption, and interactive hint must exist in both French (`src/i18n/fr.ts`) and English (`src/i18n/en.ts`).

---

## 5. Motion & Interaction Choreography

The project already ships **Framer Motion**, **GSAP + ScrollTrigger**, and **Lenis** (desktop non-touch only). Do **not** add competing animation libraries or WebGL/Three.js scenes.

- **Craft Lives Between States**: Primary interactive targets (CTAs, project cards, navigation items, skill cells) must provide tactile, directional feedback beyond a flat color swap:
  - Directional arrow translation + hairline sweep (`cubic-bezier(0.22, 1, 0.36, 1)`).
  - Subtle architectural corner brackets / hairline highlight on hover & keyboard focus.
  - Spring-driven active indicators (`layoutId` on tabs, toggles, and active navigation section tracker).
  - Scroll-linked reveals must stay **LCP-safe** (above-the-fold `h1` is always `opacity: 1` on first paint; below-the-fold reveals use restrained `y: 14px -> 0` transitions with `viewport={{ once: true, amount: 0.15 }}`).
- **Strict Reduced Motion**: Every animation respects `@media (prefers-reduced-motion: reduce)` and Framer Motion `useReducedMotion()`. Nothing may remain stuck at `opacity: 0`.
- **Custom Cursors Forbidden**: Never hide the native pointer.

---

## 6. Anti-AI-Slop Guardrails (Mandatory Checklist)

Before shipping any UI change, verify against these rules (and run `npx impeccable detect`):

1. **No redundant kickers above headings** when the heading already states the category (avoid badge + identical heading stacked vertically).
2. **No decorative stock/emoji icons** or rounded-square icon tiles above section titles.
3. **No gradient text, glassmorphic blur cards, or neon drop shadows** — paper & ink rely on contrast, spacing, and 1px hairlines.
4. **No wall-of-uppercase eyebrows** (`> 45 chars` in `uppercase`).
5. **No sub-12px functional text** and **no WCAG AA contrast failures (`< 4.5:1`)** in either Light or Dark theme.
6. **No dead static hovers** on primary actions or showcase cards.
