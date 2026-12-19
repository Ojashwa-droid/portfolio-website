---
name: shadcn-radix-ui
description: >-
  Guides accessible headless component composition with Radix UI primitives and
  Tailwind-styled shadcn/ui components. Use when building dialogs, dropdowns,
  popovers, tabs, tooltips, or copy-pasteable UI primitives in `src/components/ui/`.
---

# shadcn/ui and Radix UI

Use this skill when building or customizing accessible interactive UI primitives using Radix UI and shadcn/ui patterns with Tailwind CSS.

## When to Apply

- Implementing interactive overlays or widgets (Dialog, Popover, DropdownMenu, Select, Tabs, Tooltip, Accordion)
- Adding or customizing components in `src/components/ui/`
- Wiring `class-variance-authority` (CVA) variants and `cn()` class merging

## Guidance

1. **Use Radix Primitives for Complex Accessibility**: Never hand-roll focus trapping, Escape-key dismissal, roving tabindex, or ARIA relationships for menus, dialogs, or comboboxes—use Radix UI primitives.
2. **Own Your Component Code**: Follow shadcn/ui's pattern of keeping styled wrappers in `src/components/ui/` with `React.forwardRef` (or ref props in React 19) and `cn()` (`clsx` + `tailwind-merge`).
3. **Variant-Driven APIs**: Define visual variants (`variant`, `size`) via `cva` instead of ad-hoc boolean flags.
4. **Portal & Z-Index Hygiene**: Render overlays in Radix `Portal`s and test keyboard navigation (`Tab`, `Enter`, `Space`, `Escape`, Arrow keys) and screen reader labels (`DialogTitle`, `DialogDescription`).

## Project Conventions

- **UI Directory**: Reusable UI primitives belong in `src/components/ui/`.
- **Styling & Icons**: Tailwind CSS `3.4` (`tailwind.config.js`) and `lucide-react` are already installed. Note that `@radix-ui/*`, `clsx`, `tailwind-merge`, and `class-variance-authority` are not yet in `package.json`—confirm before adding dependencies.
- **Formatting & Linting**: Follow `.prettierrc` and `.eslintrc.cjs` (`react-refresh/only-export-components`).

## Authoritative Documentation

- [shadcn/ui Documentation](https://ui.shadcn.com/docs)
- [Radix UI Primitives Documentation](https://www.radix-ui.com/primitives/docs/overview/introduction)
