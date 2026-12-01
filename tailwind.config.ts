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
        'yellow-light': '#FFE55A',
        'yellow-pale': '#FFF3A3',
        'yellow-50': '#FFFDE7',
        // Dark palette
        'dark-900': '#0D0D1A',
        'dark-800': '#1A1A2E',
        'dark-700': '#252540',
        'dark-600': '#3A3A5C',
        // Legacy compat
        'accent-gold': '#F5C518',
        'accent-gold-dark': '#E0A800',
        'accent-gold-light': '#FFF3A3',
        'bg-primary': '#FFFFFF',
        'bg-surface': '#FFFFFF',
        'bg-subtle': '#FAFAFA',
        'text-primary': '#111111',
        'text-secondary': '#555555',
        'text-tertiary': '#888888',
        'border-light': '#EBEBEB',
        'border-medium': '#DDDDDD',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.5rem',
      },
      boxShadow: {
        'glow-yellow': '0 0 24px rgba(245, 197, 24, 0.40), 0 4px 16px rgba(245, 197, 24, 0.20)',
        'glow-yellow-sm': '0 0 12px rgba(245, 197, 24, 0.30)',
        'card': '0 4px 24px rgba(0,0,0,0.05)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.09)',
        'inner-sm': 'inset 0 1px 3px rgba(0,0,0,0.06)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-up': 'slideUp 0.4s ease forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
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
