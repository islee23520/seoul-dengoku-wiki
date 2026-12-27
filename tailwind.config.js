/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['selector', '[data-sui-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--sui-font-body, Pretendard, "Noto Sans KR", sans-serif)'],
        display: ['var(--sui-font-display, Baekya, Pretendard, "Noto Sans KR", sans-serif)'],
        mono: ['var(--sui-font-mono, "JetBrains Mono", monospace)'],
      },
      colors: {
        canvas: 'var(--sui-color-canvas, #F4F6F8)',
        surface: 'var(--sui-color-surface, #FFFFFF)',
        ink: 'var(--sui-color-ink, #141A21)',
        secondary: 'var(--sui-color-ink-secondary, #334150)',
        line: 'var(--sui-color-line, #CFD8E2)',
        sidebar: {
          bg: 'var(--sui-color-nav, #141A21)',
          hover: 'var(--sui-color-nav-hover, #222D3A)',
          text: 'var(--sui-color-nav-ink, #D0DDE8)',
          strong: 'var(--sui-color-nav-ink-strong, #EEF3F8)',
          active: 'var(--sui-color-nav-focus, #A9D1E3)',
        },
        accent: {
          DEFAULT: 'var(--sui-color-accent, #2E5B7A)',
          dark: 'var(--sui-color-accent-strong, #234963)',
          ink: 'var(--sui-color-accent-ink, #FFFFFF)',
        },
        table: {
          header: 'var(--sui-color-table-head, #1A222C)',
          alt: 'var(--sui-color-surface-sunken, #E9EEF3)',
        },
        infobox: { border: 'var(--sui-color-line, #CFD8E2)', header: 'var(--sui-color-nav, #141A21)' },
        toc: { bg: 'var(--sui-color-accent-soft, #E9EEF3)', border: 'var(--sui-color-line, #CFD8E2)' },
      },
    },
  },
  plugins: [],
}
