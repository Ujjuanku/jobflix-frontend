/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#e50914',
          black: '#141414',
          dark: '#0f0f0f',
        }
      }
    }
  },
  plugins: [],
};
