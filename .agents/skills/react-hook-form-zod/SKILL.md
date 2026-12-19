---
name: react-hook-form-zod
description: >-
  Guides type-safe form state management, schema validation, accessible error
  messaging, and submission handling using React Hook Form and Zod. Use when
  building or refactoring forms, multi-step wizards, or client-side validation.
---

# React Hook Form with Zod

Use this skill to implement performant, accessible, and strictly typed forms with React Hook Form and Zod.

## When to Apply

- Creating contact, settings, filter, or multi-step forms
- Defining shared validation schemas with `zod` and `@hookform/resolvers/zod`
- Wiring accessible field labels, descriptions, `aria-invalid`, and `aria-describedby` error messages

## Guidance

1. **Schema as Single Source of Truth**: Define the Zod schema first and infer the TypeScript type via `z.infer<typeof schema>`, passing `zodResolver(schema)` to `useForm`.
2. **Uncontrolled by Default**: Prefer `register()` for native inputs to minimize re-renders; use `Controller` only for controlled third-party or Radix UI components.
3. **Explicit Defaults & Resetting**: Always provide `defaultValues` matching the schema shape to avoid uncontrolled-to-controlled warnings, and use `isSubmitting` to disable duplicate submissions.
4. **Accessible Error Feedback**: Associate every input with a `<label>` (`htmlFor`), set `aria-invalid={!!errors.field}`, and link error text via `aria-describedby`.

## Project Conventions

- **Dependencies**: Neither `react-hook-form`, `zod`, nor `@hookform/resolvers` is currently in `package.json`; install via `npm install` only if a task calls for form handling.
- **TypeScript**: Keep `strict: true` satisfied—avoid `any` in `SubmitHandler<FormValues>` and custom resolvers.
- **Testing**: Test form validation and submission flows with `@testing-library/react` and Jest (`npm test`).

## Authoritative Documentation

- [React Hook Form Documentation](https://react-hook-form.com/get-started)
- [Zod Documentation](https://zod.dev/)
- [Hookform Resolvers (Zod)](https://github.com/react-hook-form/resolvers#zod)
