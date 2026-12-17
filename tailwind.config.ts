import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1A2E26",
        mist: "#E6EEE8",
        sheet: "#F7F8F6",
        lagoon: "#1E5463",
        leaf: "#2F6A4C",
        earth: "#9C3B28",
        palmyra: "#C6A15A",
        wash: "#F6E8E4",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
