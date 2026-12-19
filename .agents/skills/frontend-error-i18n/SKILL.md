---
name: frontend-error-i18n
description: >-
  Guides resilient frontend error handling (Error Boundaries, async error states,
  user-facing fallbacks) and internationalization (i18n, locale formatting, RTL
  support). Use when implementing error recovery UI, logging, or multi-language support.
---

# Frontend Error Handling and Internationalization

Use this skill to build fault-tolerant UIs with clear recovery paths and locale-aware formatting/translations.

## When to Apply

- Adding React Error Boundaries, fallback UIs, or async retry/recovery flows
- Integrating i18n (e.g., `react-i18next`, `react-intl`) or `Intl` date/number/currency formatting
- Supporting right-to-left (RTL) layouts or externalizing hardcoded UI strings

## Guidance

1. **Layered Error Boundaries**: Wrap route/feature sections in Error Boundaries with a recoverable fallback UI ("Try again" / reset key), rather than letting a single widget crash the entire page.
2. **Actionable Error Messages**: Show clear, non-technical messages to users while logging structured context (without PII or secrets) for diagnostics. Handle network/offline and empty states explicitly.
3. **Internationalization (i18n)**:
   - Externalize user-facing strings into typed locale dictionaries; avoid concatenating translated fragments (use interpolation and ICU pluralization).
   - Use browser-native `Intl.DateTimeFormat`, `Intl.NumberFormat`, and `Intl.RelativeTimeFormat` for locale-sensitive formatting.
   - Use CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`) in Tailwind so layouts adapt cleanly to RTL locales.

## Project Conventions

- **Current Stack**: React `18.2.0` + Tailwind CSS `3.4` (`npm run build` runs `tsc && vite build`, `npm test` runs Jest).
- **Formatting & Linting**: Adhere to `.eslintrc.cjs` and `.prettierrc`.

## Authoritative Documentation

- [React Error Boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
- [MDN Intl API Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl)
- [react-i18next Documentation](https://react.i18next.com/)
