# Design Guide: Building Themes from Scratch

You don't need design training. You need to make 5 decisions, then be consistent.

---

## The 5-Decision Framework

Every theme — dark dev tool, light SaaS app, anything — comes down to these 5 choices:

### 1. Colors

You need 5 roles filled:

| Role | What it does | Example (dark) | Example (light) |
|------|-------------|----------------|-----------------|
| Background | Page base | `#060e0a` | `#ffffff` |
| Surface | Cards, panels | `#0a1410` | `#f8f9fa` |
| Text | Primary readable content | `#5dcaa5` | `#1a1a2e` |
| Accent | Interactive elements, links | `#1d9e75` | `#4f46e5` |
| Semantic | Success/warn/error | green/amber/red | green/amber/red |

**How to pick:**

1. Start with background + text (highest contrast pair)
2. Pick one accent color you like
3. Derive surface by shifting background 5-10% toward lighter
4. Semantic colors are near-universal: green ok, amber warn, red error

**Deriving shades without a tool:** use opacity on your base color.

```css
--accent:     #4f46e5;
--accent-dim: rgba(79, 70, 229, 0.6);  /* 60% opacity = muted variant */
--accent-bg:  rgba(79, 70, 229, 0.1);  /* 10% opacity = subtle highlight */
```

**Tools:**
- Browser DevTools color picker (eyedrop any site)
- [Realtime Colors](https://www.realtimecolors.com) — see your palette on a live layout
- [Coolors](https://coolors.co) — generate and lock palette slots

### 2. Typography

| App type | Font style | Why |
|----------|-----------|-----|
| Dev tools, terminals, dashboards | Monospace | Aligns data, feels technical |
| SaaS, marketing, consumer apps | Sans-serif | Clean, readable at all sizes |
| Blogs, editorial, documentation | Serif | Readable in long-form |

**Concrete picks:**
- Mono: `"SF Mono", "Fira Code", "JetBrains Mono", Consolas, monospace`
- Sans: `"Inter", "system-ui", -apple-system, sans-serif`
- Serif: `"Merriweather", "Georgia", serif`

**Size scale** (pick 4-6 from this set):

```
12px — fine print, labels
14px — secondary text, metadata
16px — body text (browser default, use this as base)
20px — subheadings
24px — section titles
32px — page titles
```

**Letter-spacing:** Use `0.05-0.15em` on uppercase labels. Never on body text.

### 3. Spacing

Use a 4px base grid. Every spacing value is a multiple:

```
4px  — tight: between icon and label
8px  — default: padding inside small elements
12px — between related items
16px — section padding, card padding
24px — between sections
32px — major layout gaps
```

Consistency matters more than the exact values. If you use 16px padding in one card, use 16px in all cards. The 4px grid makes this easy — everything snaps.

### 4. Borders & Radius

| Style | Radius | When to use |
|-------|--------|-------------|
| Sharp | 0-2px | Dev tools, terminals, data-dense UIs |
| Rounded | 6-12px | Consumer apps, SaaS, dashboards |
| Pill | 999px | Badges, tags, toggle buttons |

**Border color:** typically 10-20% opacity of your text color, or a dedicated muted color.

```css
/* Dark theme */
--border: rgba(255, 255, 255, 0.1);

/* Light theme */
--border: rgba(0, 0, 0, 0.08);
```

### 5. Effects

Use sparingly. One or two signature effects, not everything at once.

| Effect | Good for | Avoid when |
|--------|----------|-----------|
| Box shadow | Elevation on light themes | Dark themes (invisible) |
| Glow (box-shadow with color) | Dark themes, accent emphasis | Light themes (looks odd) |
| Gradient | Buttons, hero sections | Body text backgrounds |
| Backdrop blur | Overlays, modals | Performance-sensitive mobile |
| Animation | State transitions, loading | Constant motion (distracting) |

**Example — terminal glow (from tauri app):**
```css
box-shadow: 0 0 8px rgba(93, 202, 165, 0.25);
```

**Example — SaaS elevation:**
```css
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04);
```

---

## How to Steal Styles (DevTools Workflow)

When you see a UI you like:

1. **Right-click > Inspect** the element
2. **Computed tab** — shows final resolved values (not the cascaded mess)
3. Grab these properties:
   - `background-color`, `color` (the palette)
   - `font-family`, `font-size`, `font-weight`, `letter-spacing`
   - `padding`, `margin`, `gap` (the spacing system)
   - `border-radius`, `border`
   - `box-shadow`
4. **Look for patterns** — most good UIs use 3-5 colors and 4-6 spacing values total
5. Record the values in a token file (like `tokens.css`)

**Pro tip:** In Chrome DevTools, use the color picker's eyedropper tool to sample any pixel on the page — works even on images and gradients.

**Pro tip:** Check the `<html>` or `:root` element first. Well-built sites define their tokens as CSS custom properties there.

---

## Worked Examples: Same Card, Two Styles

### Dark Terminal Card

```css
.card {
	background: var(--bg-surface);        /* #0a1410 */
	border: 1px solid var(--border);      /* #1d3a2a */
	border-radius: 2px;
	padding: 12px;
	font-family: var(--font-mono);
	color: var(--text-primary);           /* #5dcaa5 */
	box-shadow: 0 0 6px var(--overlay-glow);
}

.card-title {
	font-size: 11px;
	text-transform: uppercase;
	letter-spacing: 0.12em;
	color: var(--text-muted);            /* #0f6e56 */
	margin-bottom: 8px;
}

.card-value {
	font-size: 16px;
	color: var(--text-primary);
}
```

### Clean SaaS Card

```css
.card {
	background: var(--bg-surface);        /* #ffffff */
	border: 1px solid var(--border);      /* rgba(0,0,0,0.08) */
	border-radius: 12px;
	padding: 24px;
	font-family: var(--font-sans);
	color: var(--text-primary);           /* #1a1a2e */
	box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04);
}

.card-title {
	font-size: 14px;
	font-weight: 500;
	color: var(--text-muted);            /* #6b7280 */
	margin-bottom: 12px;
}

.card-value {
	font-size: 24px;
	font-weight: 600;
	color: var(--text-primary);
}
```

Same structure. Same token names. Completely different feel.

---

## Tools & Resources

**Palette generators:**
- [Realtime Colors](https://www.realtimecolors.com) — live preview of your palette on a real layout
- [Coolors](https://coolors.co) — quick palette generation with lock/adjust
- [oklch color picker](https://oklch.com) — perceptually uniform color space (better shade generation)

**Inspiration:**
- [Dribbble](https://dribbble.com) — search "dashboard" or "SaaS" for reference screenshots
- [Refero](https://refero.design) — real product screenshots, categorized
- Inspect any site you like with DevTools

**Fonts:**
- [Google Fonts](https://fonts.google.com) — filter by category, sort by trending
- System font stacks — zero download cost, native look

**Contrast checking:**
- DevTools — hover any color in the Styles panel to see contrast ratio
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
