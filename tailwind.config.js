/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: "#f2f5fc",
        tint: "#e9efff",
        ink: "#0f1632",
        body: "#5b6279",
        muted: "#8a92a8",
        line: "#dfe5f2",
        blue: "#3b3ff0",
        lime: "#d6f55f",
        navy: "#0f1632",
        navy2: "#1a2347",
        navyline: "#2a3561",
      },
      fontFamily: {
        heading: ["Manrope", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
