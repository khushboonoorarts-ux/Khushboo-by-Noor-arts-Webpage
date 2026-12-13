/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'magenta': '#801f3d',
        'gold': '#C9A96E',
      },
      fontFamily: {
        'serif': ['Cormorant Garamond', 'serif'],
      },
    },
  },
  plugins: [],
}
