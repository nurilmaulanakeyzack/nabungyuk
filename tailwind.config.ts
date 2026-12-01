import type { Config } from 'tailwindcss';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const daisyui = require('daisyui');

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        // Brand yellows
        'yellow-brand': '#F5C518',
        'yellow-hover': '#E5B308',
        'yellow-light': '#FFE55A',
        'yellow-pale': '#FEF9C3',
        'yellow-50': '#FFFBEB',
        // Neutral ink & surfaces (light-first fintech)
        'dark-900': '#0F172A',
        'dark-800': '#111827',
        'dark-700': '#1F2937',
        'dark-600': '#374151',
        // Compat tokens
        'accent-gold': '#F5C518',
        'accent-gold-dark': '#D97706',
        'accent-gold-light': '#FEF9C3',
        'bg-primary': '#FFFFFF',
        'bg-surface': '#FFFFFF',
        'bg-subtle': '#FAFAFA',
        'bg-warm': '#FFFDF7',
        'text-primary': '#111827',
        'text-secondary': '#4B5563',
        'text-tertiary': '#9CA3AF',
        'border-light': '#EAEAEA',
        'border-medium': '#D1D5DB',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.5rem',
      },
      boxShadow: {
        'glow-yellow': '0 8px 24px rgba(245, 197, 24, 0.28)',
        'glow-yellow-sm': '0 4px 12px rgba(245, 197, 24, 0.22)',
        'card': '0 2px 12px rgba(17, 24, 39, 0.04)',
        'card-hover': '0 10px 28px rgba(17, 24, 39, 0.07)',
        'inner-sm': 'inset 0 1px 2px rgba(17, 24, 39, 0.04)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.35s ease-out forwards',
        'slide-up': 'slideUp 0.35s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  // @ts-expect-error daisyui config not typed in Config
  daisyui: {
    themes: ['light'],
    darkTheme: false,
    base: true,
    styled: true,
    utils: true,
    logs: false,
  },
  plugins: [daisyui],
};

export default config;
