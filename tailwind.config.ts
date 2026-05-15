import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Noto Sans SC"',
          "Inter",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      colors: {
        accent: {
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
        },
        "accent-purple": {
          400: "#a78bfa",
          500: "#8b5cf6",
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "none",
            "code::before": { content: '""' },
            "code::after": { content: '""' },
            code: {
              backgroundColor: "#1e293b",
              borderRadius: "0.25rem",
              padding: "0.125rem 0.375rem",
              fontWeight: "400",
            },
          },
        },
      },
    },
  },
  plugins: [typography],
} satisfies Config;
