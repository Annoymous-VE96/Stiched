---
name: brand-design-system
description: Design tokens and styling guidelines for the Stitched Up clothing repair brand page.
---
# Brand Design System Guidelines

## Aesthetic Direction
- **Tone**: Warm, organic, tactile, sustainable, and craftsman-focused. Avoid cold tech gradients or overly flash neon aesthetics.
- **Color Palette**:
  - Primary: Deep Forest Green (`#1E3A2B`) – symbol of longevity & sustainability
  - Secondary / Accent: Terracotta Rust (`#C85A32`) – tactile, craft vibe
  - Canvas / Background: Warm Off-White / Natural Linen (`#FBF9F5`)
  - Surface Card: Light Muted Sage (`#EFECE6`)
  - Text: Charcoal (`#222222`)
- **Typography**:
  - Headings: Serif or modern warm display font (e.g., Playfair Display or Fraunces via Google Fonts).
  - Body: Clean sans-serif (e.g., Plus Jakarta Sans or Inter).

## CSS Variables Blueprint
Always use CSS custom properties in `:root` for design token consistency:
```css
:root {
  --color-bg: #FBF9F5;
  --color-surface: #EFECE6;
  --color-primary: #1E3A2B;
  --color-accent: #C85A32;
  --color-text: #222222;
  --color-text-muted: #555555;
  --radius-sm: 8px;
  --radius-lg: 16px;
  --font-heading: 'Fraunces', serif;
  --font-body: 'Plus Jakarta Sans', sans-serif;
  --transition-smooth: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}