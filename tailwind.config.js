/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0B1F3A',
          800: '#0F2A4E',
          700: '#183A63',
          600: '#1E4D84',
          500: '#2260A8',
        },
        gold: {
          400: '#C9A84C',
          300: '#DFB95A',
          200: '#EDD07A',
        },
        steel: {
          50: '#F4F7FB',
          100: '#E8EEF5',
          200: '#D1DFEC',
        },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
