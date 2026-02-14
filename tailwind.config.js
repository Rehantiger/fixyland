/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#22a97f',
        dark: '#1f2937',
      },
    },
  },
  plugins: [],
}
