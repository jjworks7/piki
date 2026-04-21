/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ios-blue': '#007aff',
        'ios-bg': '#f2f2f7',
        'ios-gray': '#8e8e93',
      },
      borderRadius: {
        'ios': '20px',
      }
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  }
}
