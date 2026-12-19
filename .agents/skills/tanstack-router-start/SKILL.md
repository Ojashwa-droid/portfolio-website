---
name: tanstack-router-start
description: >-
  Guides type-safe routing, search parameter validation, route loaders, and
  full-stack SSR/server functions with TanStack Router and TanStack Start. Use
  when implementing or migrating to TanStack Router or TanStack Start.
---

# TanStack Router and TanStack Start

Use this skill when building type-safe client routing with TanStack Router or full-stack React applications with TanStack Start.

## When to Apply

- Defining file-based or code-based route trees with end-to-end TypeScript inference
- Validating and typing URL search params (`validateSearch`)
- Implementing route `loader` functions, pending/error components, or TanStack Start `createServerFn` endpoints

## Guidance

1. **Type-Safe Search Params**: Treat URL search parameters as first-class state—validate them with Zod or a schema adapter in `validateSearch` so `useSearch()` is strictly typed.
2. **Router Context & Loaders**: Pass shared dependencies (such as a `QueryClient` or auth session) via router context and prefetch in `loader` to avoid request waterfalls.
3. **TanStack Start Server Functions**: Use `createServerFn` for server-only logic and mutations, keeping input validation and auth checks inside the server function handler.
4. **Code Splitting**: Leverage automatic route-level code splitting (`*.lazy.tsx` or auto-splitting plugin) for route components while keeping loaders lightweight.

## Project Conventions

- **Current Stack**: This repository is a **Vite + React 18** portfolio SPA without TanStack Router or TanStack Start installed. Apply this skill only when introducing TanStack Router/Start.
- **Path Aliases**: Use `@/*` for `src/*` imports (`tsconfig.json`, `vite.config.ts`).

## Authoritative Documentation

- [TanStack Router Documentation](https://tanstack.com/router/latest/docs/framework/react/overview)
- [TanStack Start Documentation](https://tanstack.com/start/latest)
