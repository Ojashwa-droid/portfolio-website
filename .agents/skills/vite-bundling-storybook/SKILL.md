---
name: vite-bundling-storybook
description: >-
  Guides code splitting (`React.lazy`, dynamic `import()`, Vite `manualChunks`),
  webpack-to-Vite migration, and Component Story Format (CSF3) Storybook stories.
  Use when optimizing bundle size, migrating build configs, or documenting UI components.
---

# Code Splitting, Webpack-to-Vite Migration, and Storybook Stories

Use this skill to optimize Vite bundle size, migrate legacy webpack setups to Vite, and write maintainable Storybook stories.

## When to Apply

- Reducing initial JS bundle size via route/component code splitting and chunk analysis
- Migrating a project from Webpack/CRA to Vite (`vite.config.ts`)
- Authoring or updating `*.stories.tsx` files in Storybook (CSF3)

## Guidance

1. **Code Splitting in Vite + React**:
   - Lazy-load heavy or below-the-fold components/routes with `React.lazy(() => import(...))` wrapped in `<Suspense fallback={...}>`.
   - Use Rollup `build.rollupOptions.output.manualChunks` in `vite.config.ts` only when profiling shows oversized vendor chunks; prefer natural dynamic `import()` boundaries first.
   - Inspect bundle composition with `rollup-plugin-visualizer` before tuning chunks.
2. **Webpack-to-Vite Migration**:
   - Replace `process.env.*` / `REACT_APP_*` with `import.meta.env.VITE_*`.
   - Move `index.html` to the project root with `<script type="module" src="/src/main.tsx"></script>`.
   - Port `resolve.alias` to `vite.config.ts` and `tsconfig.json` `paths`, and replace CommonJS `require()` with ES `import`.
3. **Storybook Stories (CSF3)**:
   - Export `meta` (`Meta<typeof Component>`) with `tags: ['autodocs']` and typed `StoryObj<typeof meta>` variants covering default, edge, loading, and error states.
   - Keep stories co-located with components (`Component.stories.tsx`) and reuse Tailwind/theme decorators in `.storybook/preview.ts`.

## Project Conventions

- **Build Tooling**: Vite `5.1.4` (`vite.config.ts`) with `@vitejs/plugin-react` and `@` alias to `./src`.
- **Scripts**: `npm run dev`, `npm run build` (`tsc && vite build`), `npm run preview`.
- **Storybook**: Not currently installed in `package.json`; add only if requested.

## Authoritative Documentation

- [Vite Guide & Building for Production](https://vite.dev/guide/build.html)
- [React `lazy` Reference](https://react.dev/reference/react/lazy)
- [Storybook CSF3 Documentation](https://storybook.js.org/docs/writing-stories)
