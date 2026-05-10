import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#151922",
        muted: "#697386",
        panel: "#ffffff",
        canvas: "#f4f6f8",
        line: "#dfe5ee",
        accent: "#2563eb",
        coral: "#ef6f6c",
        mint: "#1fa97a",
      },
      boxShadow: {
        soft: "0 18px 50px rgb(23 32 51 / 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;

