/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0b",
        surface: "#111113",
        border: "#1f1f23",
        muted: "#a1a1aa",
        accent: "#9FB4A8",
      },
    },
  },
  plugins: [],
};
