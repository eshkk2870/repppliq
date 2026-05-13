import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1B4F72",
        secondary: "#27AE60",
        accent: "#E74C3C",
        surface: "#F8F9FA",
        ink: "#1A1A2E",
      },
      fontFamily: {
        display: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgba(27, 79, 114, 0.08), 0 8px 24px -8px rgba(26, 26, 46, 0.12)",
        card: "0 4px 20px -4px rgba(27, 79, 114, 0.12)",
        lift: "0 12px 40px -12px rgba(27, 79, 114, 0.2)",
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
      transitionTimingFunction: {
        DEFAULT: "ease",
      },
    },
  },
  plugins: [],
};

export default config;
