// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fdf8f1',
          100: '#faefd9',
          200: '#f3d9ab',
          300: '#eabc72',
          400: '#e09e3d',
          500: '#d4840f',
          600: '#b5690a',
          700: '#8f4f09',
          800: '#6e3c0d',
          900: '#5a3110',
          950: '#301605',
        },
      },
      animation: {
        'in': 'in 0.3s ease forwards',
        'fade-in': 'fadeIn 0.3s ease forwards',
        'slide-in-from-right': 'slideInFromRight 0.3s ease forwards',
        'slide-in-from-bottom': 'slideInFromBottom 0.3s ease forwards',
      },
      keyframes: {
        in: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideInFromRight: {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        slideInFromBottom: {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
