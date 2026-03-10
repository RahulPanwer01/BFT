import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#23151E",
        sand: "#F6F6F6",
        brass: "#D4A53A",
        teal: "#4A2236",
        rose: "#6F294A"
      },
      boxShadow: {
        panel: "0 12px 36px rgba(35, 21, 30, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
