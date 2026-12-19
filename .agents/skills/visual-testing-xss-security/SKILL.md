---
name: visual-testing-xss-security
description: >-
  Guides visual regression testing (Playwright/Chromatic/Storybook) and frontend
  XSS prevention (safe DOM rendering, URL validation, sanitization, CSP). Use when
  setting up visual diff tests or auditing/securing user-controlled content in the UI.
---

# Visual Regression Testing and XSS Prevention

Use this skill to catch unintended visual regressions and prevent Cross-Site Scripting (XSS) vulnerabilities in frontend code.

## When to Apply

- Setting up or stabilizing visual regression tests (screenshot diffs across viewports/themes)
- Auditing or writing code that renders user input, Markdown, HTML, SVG, or dynamic URLs
- Configuring Content Security Policy (CSP) or sanitizing untrusted strings

## Guidance

1. **XSS Prevention**:
   - Rely on React's default JSX text escaping; avoid `dangerouslySetInnerHTML`, `innerHTML`, `document.write`, and `eval`.
   - If rendering untrusted HTML is unavoidable, sanitize it with `DOMPurify` using a strict allowlist before rendering.
   - Validate dynamic `href` / `src` attributes against an explicit protocol allowlist (`https:`, `http:`, `mailto:`) to block `javascript:` and `data:` URLs.
   - Add `rel="noopener noreferrer"` on external `target="_blank"` links.
2. **Visual Regression Testing**:
   - Stabilize screenshots by freezing animations/transitions, waiting for web fonts (`document.fonts.ready`), and mocking dynamic dates/network data.
   - Test critical breakpoints (mobile, tablet, desktop) and color themes.
   - Keep baseline snapshots in version control or CI artifacts (e.g., Playwright `toHaveScreenshot()` or Chromatic).

## Project Conventions

- **Current Testing**: Jest `29.7` (`jsdom`), `@testing-library/react`, `@testing-library/jest-dom`, and `axe-core` (`npm test`). Playwright/Chromatic are not currently installed.
- **Static Assets**: Inline SVG backgrounds in `tailwind.config.js` are static config; keep any dynamic SVG or HTML rendering strictly sanitized.

## Authoritative Documentation

- [OWASP Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [Playwright Visual Comparisons](https://playwright.dev/docs/test-snapshots)
- [DOMPurify](https://github.com/cure53/DOMPurify)
