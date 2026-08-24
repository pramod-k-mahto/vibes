import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F8F1E6",
        "cream-deep": "#EFE3D2",
        espresso: "#3E2C22",
        copper: "#B9836B",
        blush: "#D9BFAE",
        "ink-soft": "#6B5A4E",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
