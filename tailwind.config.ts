import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nuit: {
          DEFAULT: "#0B1F3A",
          950: "#050F1F",
          900: "#081729",
          800: "#0E2340",
          700: "#122A4D",
        },
        or: {
          DEFAULT: "#C9A227",
          400: "#D4B455",
          300: "#E0C57A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp .7s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
