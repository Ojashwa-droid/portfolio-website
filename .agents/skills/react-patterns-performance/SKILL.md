---
name: react-patterns-performance
description: >-
  Provides guidance on React 19 features (Actions, Server Components, async
  transitions), React 18/19 performance profiling, rendering optimization, and
  React Router v7 routing patterns. Use when optimizing React renders, profiling
  components, adopting React 19 APIs, or implementing React Router v7 routes.
---

# React 19 Patterns, Performance, Profiling, and React Router v7

Use this skill for modern React component architecture, performance profiling, React 19 transitions/RSC concepts, and React Router v7 data/routing patterns.

## When to Apply

- Profiling slow renders or unnecessary re-renders with React DevTools Profiler
- Implementing concurrent UI updates (`useTransition`, `useDeferredValue`) or React 19 Actions (`useActionState`, `useOptimistic`, `use`)
- Structuring Server Components vs. Client Components (`"use client"`)
- Designing routes, loaders, actions, or type-safe navigation with React Router v7

## Guidance

1. **Measure Before Optimizing**: Use React DevTools Profiler ("Highlight updates" and flamegraphs) to identify actual bottlenecks before adding `React.memo`, `useMemo`, or `useCallback`.
2. **State Colocation**: Keep state as close to where it is used as possible to minimize parent re-renders; split context providers by update frequency.
3. **React 19 Patterns** (when targeting React 19+):
   - Prefer Actions and `useActionState` for async form/mutation pending and error states.
   - Use `useOptimistic` for immediate UI feedback during async mutations.
   - Keep `"use client"` boundaries as leaf-level as possible when using React Server Components.
4. **React Router v7**:
   - Co-locate route `loader`/`action` data functions with route modules when using framework mode, or use declarative `<Routes>` / `createBrowserRouter` in library mode.
   - Use `<Link>` / `NavLink` and `useNavigation()` for pending UI states.

## Project Conventions

- **Current React Version**: This repository currently uses **React `18.2.0`** with Vite (`@vitejs/plugin-react`), not React 19 or React Router. Apply React 18-compatible patterns unless upgrading `react` and `react-dom`.
- **Linting**: `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` are enforced via `npm run lint` (`--max-warnings 0`).
- **TypeScript**: Strict mode (`strict: true`, `noUnusedLocals`, `noUnusedParameters`) with `@/*` mapped to `src/*`.

## Authoritative Documentation

- [React Documentation](https://react.dev/reference/react)
- [React 19 Upgrade Guide & Release Notes](https://react.dev/blog/2024/12/05/react-19)
- [React Router v7 Documentation](https://reactrouter.com/home)
