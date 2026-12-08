/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#5B50E8", deep: "#2E2A8C", soft: "#E6E4FF" },
        gold: { DEFAULT: "#FF8A5B", soft: "#FFEADF" },
        ink: "#13122B",
        paper: "#F7F6FF",
      },
      fontFamily: {
        display: ['"Outfit"', "sans-serif"],
        body: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        glow: "0 18px 40px -16px rgba(91,80,232,0.55)",
        gold: "0 18px 40px -16px rgba(255,138,91,0.65)",
      },
    },
  },
  plugins: [],
};
