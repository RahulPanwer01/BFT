import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#23151E",
        sand: "#FFF7F8",
        brass: "#D4A53A",
        teal: "#B24774",
        rose: "#6F294A"
      },
      boxShadow: {
        panel: "0 18px 60px rgba(111, 41, 74, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
