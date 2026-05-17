

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#5F6FFF",
        secondary: "#0EA5E9",
        success: "#22C55E",
        danger: "#EF4444",
        warning: "#F59E0B"
      },
      gridTemplateColumns: {
        auto: 'repeat(auto-fill, minmax(300px, 1fr))'
      }
    },
  },
  plugins: [],
}