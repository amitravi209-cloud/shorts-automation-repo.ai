import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 16px 50px rgba(15, 23, 42, 0.12)"
      },
      backgroundImage: {
        glass: "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.03))"
      }
    }
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
