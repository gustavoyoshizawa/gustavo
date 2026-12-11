import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        subtle: "var(--subtle)",
        border: "var(--border)",
        "control-border": "var(--control-border)",
        card: "var(--card-bg)",
        "card-border": "var(--card-border)",
        badge: "var(--badge-bg)",
        "badge-border": "var(--badge-border)",
        accent: {
          DEFAULT: "#c94b70",
          deep: "#8c223f",
          light: "#d65d82",
          text: "var(--accent-text)",
          glow: "rgba(201, 75, 112, 0.2)",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Crimson Text", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Poppins", "sans-serif"],
        mono: [
          "var(--font-mono)",
          "JetBrains Mono",
          "Geist Mono",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
