import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { brand: "#0057B8", ink: "#101010", violet2: "#675fa6", coral: "#ff8d6d", sky2: "#69b3e7", mist: "#fafafa", haze: "#e1ebfb" },
      fontFamily: { sans: ['"Inter Tight Variable"', "Inter", "system-ui", "sans-serif"], mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"] },
      borderRadius: { card: "28px" },
      letterSpacing: { tightest: "-0.045em" },
    },
  },
  plugins: [],
} satisfies Config;
