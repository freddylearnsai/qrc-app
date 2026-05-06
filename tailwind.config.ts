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
          DEFAULT: "#FD4834",
          dark: "#dd3120",
          light: "#ffdad6",
          ghost: "rgba(253, 72, 52, 0.12)",
        },
        navy: {
          DEFAULT: "#00041f",
          subtle: "#7584bf",
        },
        surface: {
          DEFAULT: "#f7fafd",
          white: "#ffffff",
          base: "#ebeef1",
          high: "#e5e8eb",
        },
        outline: {
          DEFAULT: "#757680",
          variant: "#c6c5d1",
        },
        error: {
          DEFAULT: "#ba1a1a",
          bg: "#fff8f7",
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
