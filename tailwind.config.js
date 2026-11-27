/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: '#D4A017',
        'light-gold': '#F9D423',
        'deep-red': '#8B1E1E',
        'dark-brown': '#2C1810',
        cream: '#FDF8F0',
        'logo-green': '#1B3B2B',
        'darker-green': '#0a140f',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}