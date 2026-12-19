/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg)',
        subtle: 'var(--bg-subtle)',
        surface: 'var(--surface)',
        ink: 'var(--text-h)',
        body: 'var(--text)',
        muted: 'var(--muted)',
        line: 'var(--border)',
        blueprint: '#0F5C48',
        signal: '#21569F',
        skyaccent: '#439BCE',
        amberbadge: '#FFE14D',
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
