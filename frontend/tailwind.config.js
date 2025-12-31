/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dashboard-bg': '#0f172a', // Slate 900
        'dashboard-card': '#1e293b', // Slate 800
        'accent-primary': '#3b82f6', // Blue 500
        'accent-secondary': '#8b5cf6', // Violet 500
        'success': '#10b981', // Emerald 500
        'warning': '#f59e0b', // Amber 500
        'danger': '#ef4444', // Red 500
      }
    },
  },
  plugins: [],
}
