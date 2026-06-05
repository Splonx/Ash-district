import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#121614",
        coal: "#1F2926",
        mist: "#E7EFEA",
        sand: "#B85B3E",
        taupe: "#53625D",
        paper: "#F7F4EA",
        oxide: "#B85B3E",
        verdigris: "#2F7D68",
        cobalt: "#2857A4",
        chartreuse: "#D4E157"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        display: ["var(--font-display)", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 18px 44px rgba(18, 22, 20, 0.10)",
        line: "6px 6px 0 rgba(18, 22, 20, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
