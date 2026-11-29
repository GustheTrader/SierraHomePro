/** Tailwind is built into the bundle (no runtime CDN script). Theme moved here from index.html. */
const config = {
  darkMode: 'class',
  theme: {
    /* "Field Ledger" system: near-square corners. Full rounding is kept only for dots and avatars. */
    borderRadius: {
      none: '0',
      sm: '1px',
      DEFAULT: '2px',
      md: '2px',
      lg: '2px',
      xl: '3px',
      '2xl': '3px',
      '3xl': '4px',
      full: '9999px',
    },
    extend: {
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        /* Hard offset shadows instead of soft, blurry glows */
        sm: 'none',
        DEFAULT: 'none',
        md: '3px 3px 0 0 rgb(var(--c-shadow) / 0.35)',
        lg: '4px 4px 0 0 rgb(var(--c-shadow) / 0.35)',
        xl: '6px 6px 0 0 rgb(var(--c-shadow) / 0.4)',
        '2xl': '8px 8px 0 0 rgb(var(--c-shadow) / 0.45)',
      },
      colors: {
        zinc: {
          950: 'rgb(var(--c-bg) / <alpha-value>)',
          900: 'rgb(var(--c-surface) / <alpha-value>)',
          800: 'rgb(var(--c-border) / <alpha-value>)',
          700: 'rgb(var(--c-border-strong) / <alpha-value>)',
          600: 'rgb(var(--c-muted-strong) / <alpha-value>)',
          500: 'rgb(var(--c-muted) / <alpha-value>)',
          400: 'rgb(var(--c-text-secondary) / <alpha-value>)',
          300: 'rgb(var(--c-text-body) / <alpha-value>)',
          200: 'rgb(var(--c-text-strong) / <alpha-value>)',
          100: 'rgb(var(--c-text-primary) / <alpha-value>)',
          50:  'rgb(var(--c-text-peak) / <alpha-value>)',
        },
        emerald: {
          50:  'rgb(var(--c-brand-50) / <alpha-value>)',
          100: 'rgb(var(--c-brand-100) / <alpha-value>)',
          200: 'rgb(var(--c-brand-200) / <alpha-value>)',
          300: 'rgb(var(--c-brand-300) / <alpha-value>)',
          400: 'rgb(var(--c-brand-400) / <alpha-value>)',
          500: 'rgb(var(--c-brand-500) / <alpha-value>)',
          600: 'rgb(var(--c-brand-600) / <alpha-value>)',
          700: 'rgb(var(--c-brand-700) / <alpha-value>)',
          800: 'rgb(var(--c-brand-800) / <alpha-value>)',
          900: 'rgb(var(--c-brand-900) / <alpha-value>)',
        },
        sierra: {
          navy: '#102333',
          'navy-hover': '#182F41',
          copper: '#5E8BA6',
          'copper-hover': '#4A7690',
          cream: '#F7F5F0',
        }
      }
    }
  }
};

/** @type {import('tailwindcss').Config} */
export default {
  ...config,
  content: ['./index.html', './App.tsx', './index.tsx', './constants.tsx', './components/**/*.{ts,tsx}'],
};
