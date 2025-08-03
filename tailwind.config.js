/** @type {import('tailwindcss').Config} */
export default { // Note: Vite uses 'export default' instead of 'module.exports'
  content: [
    "./index.html", // Vite's main HTML file
    "./src/**/*.{js,ts,jsx,tsx}", // Scans all JS, TS, JSX, TSX files in src
  ],
  theme: {
    extend: {
      fontFamily: { // Add Inter font
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}