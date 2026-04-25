/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // enable dark mode via a class on an ancestor element (e.g., <html>)
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx,css}",
  ],
  theme: {
    extend: {
        fontFamily: {
        certificate: ['"Great Vibes"', 'cursive'],
        }
    },
  },
  plugins: [],
}
