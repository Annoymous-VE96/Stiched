---
name: UI-animation-accessibility
description: Controls motion design and accessibility standards to keep animations subtle and elegant.
---
# UI Animation & Accessibility Standards

## Subtle Motion Rules
- **Scroll Fade-In**: Use `IntersectionObserver` to trigger a light transform (`translateY(20px)` to `0`) and opacity fade-in as elements scroll into view.
- **Button Hover**: Slight lift (`transform: translateY(-2px)`) with a smooth shadow transition. Avoid aggressive scale jumps.
- **Cards**: Subtle border color or elevation change on hover.

## Accessibility
- Respect `prefers-reduced-motion` media queries by disabling transform transitions for users who prefer reduced motion.
- Ensure all interactive elements (`<button>`, `<a>`) have clear `:focus-visible` outline styles.