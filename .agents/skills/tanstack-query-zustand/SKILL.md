---
name: tanstack-query-zustand
description: >-
  Guides server-state caching, mutations, and optimistic updates with TanStack
  Query alongside lightweight client-state stores with Zustand. Use when managing
  async API data, caching, invalidation, or global UI state.
---

# TanStack Query and Zustand

Use this skill to separate server state (TanStack Query) from client/UI state (Zustand) cleanly.

## When to Apply

- Fetching, caching, paginating, or mutating remote API data
- Implementing optimistic updates and cache invalidation
- Managing cross-component client state (theme, modal/drawer state, filters) without prop-drilling

## Guidance

1. **Separate Server State from Client State**: Never mirror API responses into Zustand when TanStack Query already caches and synchronizes them. Reserve Zustand for ephemeral or client-owned state.
2. **Structured Query Keys**: Use factory functions or hierarchical array keys (e.g., `['projects', { filter }]`) so `invalidateQueries` targets the right scope cleanly.
3. **Fine-Grained Zustand Selectors**: Select only the needed slice/action (`useStore((s) => s.count)`) or use `useShallow` to prevent unrelated component re-renders.
4. **Error & Loading States**: Handle `isPending`, `isError`, and retry/staleTime policies explicitly; avoid silent failures in `onError`.

## Project Conventions

- **Dependencies**: `@tanstack/react-query` and `zustand` are not currently installed in `package.json`; add them via `npm install` only when the project requires server-state caching or global client state.
- **TypeScript**: Use strict generic typing for query functions and Zustand `StateCreator` slices.

## Authoritative Documentation

- [TanStack Query (React) Documentation](https://tanstack.com/query/latest/docs/framework/react/overview)
- [Zustand Documentation](https://zustand.docs.pmnd.rs/)
