---
name: vanilla-component-builder
description: Enforces pure HTML, CSS, and ES6 Vanilla JavaScript standards for component generation.
---
# Vanilla Component Builder Rules

## Code Rules
1. **HTML**: Semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<article>`).
2. **CSS**: Clean Flexbox and CSS Grid layouts. Mobile-first responsive design using media queries (`min-width`). No utility framework classes.
3. **JS**: Modular ES6 JavaScript. Use `document.querySelector`, `addEventListener`, and `IntersectionObserver`. No jQuery or npm packages.
4. **File Structure**:
   - `index.html`
   - `styles/main.css`
   - `scripts/main.js`
   - `assets/images/`