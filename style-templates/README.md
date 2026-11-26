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
Clean light theme for consumer/SaaS apps. Inter font, subtle shadows, rounded corners.

![SaaS theme](./screenshots/saas.png)

| File | Purpose |
|------|---------|
| `example.html` | **Open in browser to preview** — renders all components with the theme |
| `tokens.css` | CSS custom properties — maps 1:1 with terminal theme tokens |

## Guide

[`DESIGN_GUIDE.md`](./DESIGN_GUIDE.md) — How to build themes from scratch (5-decision framework, DevTools workflow, worked examples).

## Usage

Pick a theme directory and import its tokens first:

```css
@import "./terminal/tokens.css";
@import "./terminal/base.css";
@import "./terminal/components.css";
```
