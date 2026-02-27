import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#FAFAF8",
        surface: "#FFFFFF",
        border: "#E5E5E3",
        "text-primary": "#1A1A1A",
        "text-secondary": "#8A8A87",
        accent: "#FF5500",
        "accent-hover": "#E64D00",
        "accent-light": "#FFF0EB",
      },
      fontFamily: {
        sans: ["Inter", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["JetBrains Mono", "SF Mono", "Menlo", "monospace"],
      },
      fontSize: {
        "display": ["3rem", { lineHeight: "1.05", letterSpacing: "-0.03em", fontWeight: "600" }],
        "heading": ["1.5rem", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "600" }],
        "body": ["0.9375rem", { lineHeight: "1.6", letterSpacing: "-0.01em" }],
        "caption": ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.02em" }],
        "mono-sm": ["0.6875rem", { lineHeight: "1.4", letterSpacing: "0.04em" }],
      },
      borderRadius: {
        "sm": "6px",
        "md": "10px",
        "lg": "14px",
      },
      boxShadow: {
        "card": "0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)",
        "card-hover": "0 4px 12px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)",
      },
    },
  },
  plugins: [],
}

export default config
