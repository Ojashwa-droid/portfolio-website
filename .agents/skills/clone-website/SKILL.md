---
name: clone-website
description: >-
  Rebuilds or migrates an existing website layout into clean, modular frontend
  code using Antigravity's browser subagent for visual and computed-style
  reconnaissance, token extraction, section-by-section implementation, and
  responsive QA. Use when migrating an owned site or recreating a reference layout.
---

# Clone Website (Antigravity-Compatible)

Use this skill to inspect an existing web page and rebuild its layout, design tokens, responsive breakpoints, and interactive states in clean, maintainable code.

## When to Apply

- Migrating a site you own or have permission to rebuild (e.g., Webflow, WordPress, or static HTML) into React + Tailwind CSS
- Recreating a reference layout structure using your own brand, copy, and assets
- Performing visual and computed-style parity checks between a reference URL and a local build

## Rights and Safety Guardrails

- **Authorization**: Confirm the target site is owned by the user, open-source/licensed, or used strictly as a structural layout reference with original copy, branding, and assets.
- **No Bot/Auth Bypass**: Never attempt to bypass CAPTCHAs, anti-bot challenges, paywalls, or login walls. If the `browser` subagent reports a blocked origin or gate, stop and inform the user.

## Workflow (Antigravity Native)

1. **Reconnaissance via `browser` Subagent**:
   - Invoke the `browser` subagent (with `Model: "flash"`) to open the target URL and inspect it across desktop (`1440px`), tablet (`768px`), and mobile (`390px`) viewports.
   - Extract structural sections, grid/flex layouts, typography scale, color palette, spacing, border radii, shadows, and interactive states (hover, focus, mobile menu, modals).
   - Store any reconnaissance notes or screenshots in the conversation's `scratch/` directory (not inside `src/`).

2. **Design Token & Component Plan**:
   - Map extracted colors, fonts, and spacing to semantic tokens in `tailwind.config.js` and `src/index.css` before writing components.
   - Break the page into a section-by-section component tree (`src/components/` for page sections, `src/components/ui/` for reusable primitives).

3. **Section-by-Section Implementation**:
   - Build one section at a time with semantic HTML, accessible landmarks, `lucide-react` icons, and `prefers-reduced-motion` support.
   - Replace proprietary third-party copy, logos, and images with original or user-provided assets.

4. **Visual & Responsive Verification**:
   - Start the local Vite dev server (`npm run dev`, using `BypassSandbox: true` on Windows if the `browser` subagent needs to reach `localhost`) and delegate visual inspection of `http://localhost:5173` to the `browser` subagent across desktop, tablet, and mobile viewports.
   - If comparing against a reference screenshot, stage the reference image under `<Artifact Directory Path>/browser_sandbox/references/` so the `browser` subagent can inspect it via `read_file`.
   - Run `npm run lint`, `npm run build`, and `npm test` to verify TypeScript, ESLint, and accessibility checks.

## Project Conventions

- **Stack**: Vite `5.1.4` + React `18.2.0` + TypeScript (`strict: true`, `@/*` alias to `src/*`) + Tailwind CSS `3.4.1`.
- **Formatting & Linting**: Prettier (`.prettierrc`) and ESLint (`.eslintrc.cjs`, `--max-warnings 0`).
- **Tests**: Jest + `@testing-library/react` + `axe-core` (`npm test`).

## Authoritative Documentation

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev/reference/react)
- [Vite Documentation](https://vite.dev/guide/)
- [Inspiration: TerminalSkills `clone-website`](https://github.com/TerminalSkills/skills/blob/main/skills/clone-website/SKILL.md)
