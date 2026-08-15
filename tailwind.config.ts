import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: ["./pages/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#10261C", light: "#18382A", dark: "#0A1811" },
        charcoal: { DEFAULT: "#111315", light: "#1C1F22", subtle: "#2A2E33" },
        cream: { DEFAULT: "#F6F1E7", light: "#FAF7F2", dark: "#EAE2D2" },
        gold: { DEFAULT: "#F4C542", hover: "#E5B634", light: "#FDF4DB" },
        mutedGreen: { DEFAULT: "#667B6D", light: "#82998A", dark: "#4E5F54" }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-outfit)", "sans-serif"]
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0', transform: 'translateY(8px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } }
      },
      animation: { 'fade-in': 'fadeIn 0.25s ease-out forwards' }
    }
  },
  plugins: []
};
export default config;