import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080808",
        wood: "#1A0F0A",
        amber: "#D89B45",
        paper: "#F1E8D5",
        neon: "#4B4CFF",
        violet: "#7C3AED",
        blood: "#9A2E22",
      },
      fontFamily: {
        sans: ["var(--font-body)", "Arial Narrow", "sans-serif"],
        display: ["var(--font-display)", "Impact", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
