import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#346f1b",
        "primary-deep": "#082539",
        "primary-light": "#75bb23",
        accent: "#549a32",
        taupe: "#a4b9bd",
        ink: "#082539",
        muted: "#50626b",
        line: "#dbe5e2",
        tint: "#eef5ed",
        card: "#FFFFFF",
        danger: "#B3473A",
        positive: "#237C68",
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        serif: ["Inter", "Arial", "sans-serif"],
        caps: ["Inter", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 18px 50px -12px rgba(17,14,12,0.25)",
        glow: "0 0 0 1px rgba(0,51,44,0.12), 0 10px 30px -8px rgba(0,51,44,0.25)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.4s ease both",
        pulseSoft: "pulseSoft 1.4s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
