import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        navy: "#1a1a2e",
        gold: "#c9a84c",
        "gold-light": "#e8c96a",
        cream: "#f5f0e8",
      },
    },
  },
  plugins: [],
};

export default config;
