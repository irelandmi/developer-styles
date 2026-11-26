# Style Templates

Reusable design token sets and CSS templates. Each subdirectory is a self-contained theme.

## Themes

### [`terminal/`](./terminal/)
Dark green-on-black cyberpunk aesthetic. Extracted from the [tauri-vite-react](../../../scratchpad/tauri-vite-react/tauri-app) dashboard app.

![Terminal theme](./screenshots/terminal.png)

| File | Purpose |
|------|---------|
| `example.html` | **Open in browser to preview** — renders all components with the theme |
| `tokens.css` | CSS custom properties (colors, fonts, spacing, radii) |
| `base.css` | Root styles, body reset, terminal container with scanline effect |
| `components.css` | Buttons, tabs, panels, forms, tables, cards |
| `charts.css` | SVG sparklines, bar charts, heatmaps, KPI grids, legends |
| `utilities.css` | Status colors, log levels, diff markers, animations |
| `component-patterns.tsx` | React component conventions (panel, SVG chart, context usage) |

### [`saas/`](./saas/)
Clean theme for consumer/SaaS apps. Inter font, subtle shadows, rounded corners. Light by default; dark follows the OS, or force it with `data-theme="dark"` / `"light"` on `<html>` (or any element to scope it).

| Light | Dark |
|-------|------|
| ![SaaS theme](./screenshots/saas.png) | ![SaaS dark theme](./screenshots/saas-dark.png) |

| File | Purpose |
|------|---------|
| `example.html` | **Open in browser to preview** — renders all components with the theme |
| `tokens.css` | CSS custom properties (light + dark) — maps 1:1 with terminal theme tokens |

### [`nod/`](./nod/)
RTS command-interface theme in the style of Command & Conquer's Nod faction, built on the SaaS layout. Red on charcoal, Inter body with Rajdhani display type, a thin hazard-stripe accent, a sweeping scan line, and Tiberium-green success states.

![Nod theme](./screenshots/nod.png)

| File | Purpose |
|------|---------|
| `example.html` | **Open in browser to preview** — renders all components with the theme |
| `tokens.css` | CSS custom properties, plus `--font-display` |
| `base.css` | Body backdrop, scan line, cards, section headings, hazard stripes |
| `components.css` | Buttons, tabs, inputs, badges, tables, KPIs, plus command bar, credits, power meter, radar, build queue, EVA feed |

## Shared Components

### [`components/`](./components/)
Theme-agnostic CSS that reads only tokens, so it works with every theme. No JavaScript: modals, drawers, the command palette and live toasts use the native `popover` attribute; menus use `<details>`.

![Shared components](./screenshots/components.png)

| File | Purpose |
|------|---------|
| `example.html` | **Open in browser to preview** — swap the tokens `<link>` to preview another theme |
| `feedback.css` | Alerts, toasts, empty state, skeletons, progress bars, spinner |
| `overlays.css` | Modal, drawer, command palette, dropdown menu, tooltip, kbd |

## Guide

[`DESIGN_GUIDE.md`](./DESIGN_GUIDE.md) — How to build themes from scratch (5-decision framework, DevTools workflow, worked examples).

## Usage

Pick a theme directory and import its tokens first:

```css
@import "./terminal/tokens.css";
@import "./terminal/base.css";
@import "./terminal/components.css";

/* optional, any theme */
@import "./components/feedback.css";
@import "./components/overlays.css";
```
