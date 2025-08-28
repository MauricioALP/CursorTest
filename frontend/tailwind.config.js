/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ecogreen: "#006341",
        ecoyellow: "#FFD100",
        ecowhite: "#FFFFFF"
      }
    }
  },
  plugins: []
}


