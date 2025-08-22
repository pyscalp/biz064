/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#0D47A1', // Deep Blue
        'secondary': '#00796B', // Teal
        'accent': '#00BFA5', // Bright Teal
        'neutral': '#F5F5F5', // Light Gray
        'dark': '#212121', // Almost Black
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      height: {
        'screen-hero': 'calc(100vh - 80px)',
      }
    },
  },
  plugins: [],
}