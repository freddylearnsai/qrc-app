import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/providers/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#059669",
          dark: "#047857",
          light: "#D1FAE5",
          ghost: "rgba(5, 150, 105, 0.12)",
        },
        black: {
          DEFAULT: "#000000",
          subtle: "#333333",
        },
        surface: {
          DEFAULT: "#FAFAFA",
          white: "#ffffff",
          base: "#F0F0F0",
          high: "#E5E5E5",
        },
        outline: {
          DEFAULT: "#888888",
          variant: "#D1D1D1",
        },
        error: {
          DEFAULT: "#E11D48",
          bg: "#FFF1F2",
        },
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      fontSize: {
        h1: ["32px", { lineHeight: "40px", fontWeight: "800" }],
        h2: ["24px", { lineHeight: "32px", fontWeight: "700" }],
        h3: ["20px", { lineHeight: "28px", fontWeight: "700" }],
        body: ["16px", { lineHeight: "24px", fontWeight: "500" }],
        sm: ["14px", { lineHeight: "20px", fontWeight: "500" }],
        caps: ["12px", { lineHeight: "16px", fontWeight: "700" }],
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        full: "9999px",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
      },
      boxShadow: {
        card: "0 2px 8px rgba(7, 26, 80, 0.08)",
        "card-hover": "0 4px 16px rgba(7, 26, 80, 0.12)",
      },
      transitionDuration: {
        fast: "120ms",
        base: "200ms",
      },
    },
  },
  plugins: [],
};

export default config;
