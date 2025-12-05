/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./**/*.html",
    "./index.js",
    "./**/*.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        'main': ['"Metal Mania"', 'system-ui'],
        'desc': ['"Pirata One"', 'cursive'],
      },
      colors: {
        'primary': '#e63946',
        'secondary': '#f4a261',
        'accent-gold': '#d4af37',
        'dark-navy': '#1d3557',
        'deep-blue': '#0d1b2a',
        'light-blue': '#457b9d',
        'cream': '#f1faee',
      }
    },
  },
  plugins: [],
}
