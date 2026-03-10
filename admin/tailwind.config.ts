import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: "#0B1220",
        accent: "#F59E0B"
      }
    }
  },
  plugins: []
};

export default config;
