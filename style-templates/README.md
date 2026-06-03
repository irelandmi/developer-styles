# Style Templates

Reference templates extracted from the [tauri-vite-react](../../../scratchpad/tauri-vite-react/tauri-app) dashboard app. Terminal/cyberpunk aesthetic with a dark green-on-black color scheme.

## Files

| File | Purpose |
|------|---------|
| [`DESIGN_GUIDE.md`](./DESIGN_GUIDE.md) | Practical guide to building themes from scratch (5-decision framework, DevTools workflow, worked examples) |
| `tokens.css` | CSS custom properties — terminal/cyberpunk dark theme |
| [`theme-saas.css`](./theme-saas.css) | CSS custom properties — clean SaaS/consumer light theme |
| `base.css` | Root styles, body reset, terminal container with scanline effect |
| `components.css` | Buttons, tabs, panels, forms, tables, cards |
| `charts.css` | SVG sparklines, bar charts, heatmaps, KPI grids, legends |
| `utilities.css` | Status colors, log levels, diff markers, animations |
| `component-patterns.tsx` | React component conventions (panel, SVG chart, context usage) |

## Usage

Copy `tokens.css` into any new project and import it first. Override the custom properties to adapt the palette while keeping the structural patterns.

```css
@import "./tokens.css";
@import "./base.css";
@import "./components.css";
```
