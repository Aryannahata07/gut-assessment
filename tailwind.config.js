/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nature: {
          50: '#f1f8f1',
          100: '#def0de',
          200: '#bee0bf',
          300: '#90c893',
          400: '#5da861',
          500: '#3e8c43',
          600: '#2d6d31',
          700: '#26572a',
          800: '#224625',
          900: '#1d3a20',
        }
      }
    },
  },
  plugins: [],
}
