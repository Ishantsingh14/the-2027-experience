/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#080808',
          900: '#0d0d0d',
          800: '#141414',
        },
        gold: {
          50: '#faf5ea',
          100: '#f3e8cf',
          200: '#e9d5a8',
          300: '#e0c489',
          400: '#d6b46a',
          500: '#c5a055',
          600: '#a5823f',
          700: '#7d6230',
          800: '#4d3c1e',
          900: '#261e10',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
    },
  },
  plugins: [],
};
