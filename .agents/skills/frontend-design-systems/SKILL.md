---
name: frontend-design-systems
description: >-
  Guides UI architecture, design tokens, responsive layouts, Tailwind CSS theming,
  and accessible component design. Use when building or refactoring UI components,
  design tokens, typography, color palettes, or responsive layouts.
---

# Frontend Design and Design Systems

Use this skill to design cohesive, accessible, and maintainable user interfaces and design token systems.

## When to Apply

- Creating or updating UI components, page layouts, or responsive breakpoints
- Defining or extending color palettes, typography scales, spacing, and surface tokens
- Auditing contrast, keyboard navigation, focus states, or semantic HTML

## Guidance

1. **Token-First Styling**: Define colors, fonts, spacing, and radii as semantic tokens in Tailwind config or CSS variables rather than hardcoding hex values in components.
2. **Semantic HTML & Accessibility**: Use native landmarks (`<main>`, `<nav>`, `<section>`, `<header>`), heading hierarchy, visible focus rings (`focus-visible`), and WCAG AA contrast ratios (4.5:1 for normal text, 3:1 for large text).
3. **Composable Primitives**: Build small, single-responsibility components with explicit TypeScript prop interfaces and `className` merging.
4. **Responsive & Motion Safety**: Design mobile-first using fluid layouts (Flexbox/Grid) and respect `prefers-reduced-motion` for animations.

## Project Conventions

- **Styling**: Tailwind CSS `3.4` (`tailwind.config.js`) with semantic tokens (`background`, `primary`, `accent.teal`, `accent.sage`), font families (`Inter`, `Playfair Display`), and custom SVG background patterns (`geometric-pattern`, `biological-pattern`).
- **Icons**: `lucide-react`.
- **Component Location**: Page sections in `src/components/` and reusable UI primitives in `src/components/ui/`.
- **Accessibility Testing**: `axe-core` and `@testing-library/jest-dom` are configured in Jest (`npm test`).
- **Formatting**: Prettier (`.prettierrc`: single quotes, 2-space indent, semicolons, 100-char print width).

## Authoritative Documentation

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [WAI-ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/)
- [Lucide Icons](https://lucide.dev/guide/packages/lucide-react)
