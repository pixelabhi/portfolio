/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        linen: {
          50: '#fcfbf8',
          100: '#f7f4ef',
          200: '#ebe6dc',
          300: '#ded7cb',
          400: '#c5bbae',
        },
        darkLinen: {
          900: '#151412',
          800: '#1b1916',
          700: '#22201c',
          600: '#2a2723',
          500: '#38342e',
        },
        wine: {
          50: '#fdf2f4',
          100: '#fce7ea',
          400: '#e24a73',
          500: '#b11f4b',
          600: '#9a1a41',
          700: '#7e1434',
        },
        ink: {
          900: '#242424',
          800: '#3d3d3d',
          700: '#5c5c5c',
          600: '#6f6f6f',
          500: '#8a8a8a',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['Consolas', 'Courier New', 'Courier', 'monospace'],
      },
      letterSpacing: {
        tighter: '-0.05em',
        tightest: '-0.07em',
      }
    },
  },
  plugins: [],
};
