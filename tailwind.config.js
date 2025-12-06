/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        sx430: "430px",  
        sx650: "650px",  
      },
    },
  },
  plugins: [],
}