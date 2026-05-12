import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FFF8F5",
        blush: "#F7EDE7",
        petal: "#FAF3EF",
        espresso: "#2B1F1A",
        rose: "#D8A7A7",
        champagne: "#C9A76A",
        cocoa: "#6B4B3E",
      },
      fontFamily: {
        serif: ["Comic Sans MS", "Short Stack", "Comic Neue", "cursive"],
        display: ["Comic Sans MS", "Short Stack", "Comic Neue", "cursive"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        boutique: "0 24px 70px rgba(73, 45, 36, 0.12)",
        soft: "0 16px 45px rgba(72, 47, 38, 0.10)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" }
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" }
        },
        "soft-pulse": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.02)" }
        }
      },
      animation: {
        "fade-up": "fade-up 700ms ease both",
        "accordion-down": "accordion-down 250ms ease-out",
        "accordion-up": "accordion-up 250ms ease-out",
        "soft-pulse": "soft-pulse 5s ease-in-out infinite"
      }
    },
  },
  plugins: [],
} satisfies Config;
