/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Customize colors to match Bootstrap if needed
        primary: '#0d6efd', // Bootstrap primary blue
        secondary: '#6c757d', // Bootstrap secondary gray
      },
    },
  },
  plugins: [],
}
