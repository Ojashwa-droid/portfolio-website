---
name: nextjs-app-router
description: >-
  Guides Next.js App Router architecture, Server and Client Components,
  streaming with Suspense, Server Actions, route handlers, and caching. Use when
  building, migrating to, or debugging a Next.js App Router application.
---

# Next.js App Router

Use this skill when working with Next.js App Router conventions, server/client boundaries, data fetching, and full-stack routing.

## When to Apply

- Designing `app/` directory layouts, pages, loading UI (`loading.tsx`), and error boundaries (`error.tsx`)
- Deciding between Server Components, Client Components (`'use client'`), Route Handlers (`route.ts`), and Server Actions (`'use server'`)
- Configuring caching, revalidation (`revalidatePath`, `revalidateTag`), metadata, or middleware

## Guidance

1. **Default to Server Components**: Keep data fetching, secrets, and heavy dependencies on the server; add `'use client'` only at interactive leaf components.
2. **Streaming & Suspense**: Wrap slow async subtrees in `<Suspense fallback={...}>` or use `loading.tsx` to stream shell UI immediately.
3. **Mutations via Server Actions**: Validate inputs on the server (e.g., with Zod), enforce authorization inside every Server Action and Route Handler, and revalidate affected paths or tags.
4. **Explicit Caching**: Understand dynamic vs. static rendering triggers (`cookies()`, `headers()`, `searchParams`, `cache: 'no-store'`) and configure `next/image` and `next/font` for Core Web Vitals.

## Project Conventions

- **Current Stack**: This repository is a **Vite + React 18 SPA** (`vite.config.ts`, `index.html`) and does not use Next.js. Only apply this skill if migrating to Next.js or working in a Next.js subproject.
- **TypeScript & Formatting**: Maintain `strict: true`, `@/*` path alias, ESLint, and Prettier conventions.

## Authoritative Documentation

- [Next.js App Router Documentation](https://nextjs.org/docs/app)
- [React Server Components in Next.js](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Next.js Server Actions and Mutations](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
