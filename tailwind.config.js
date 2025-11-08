/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        'soft-lg': '0 10px 20px rgba(0,0,0,0.08)',
        'soft-xl': '0 20px 40px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
}
