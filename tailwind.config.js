/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Archivo Variable"', "Archivo", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", '"Liberation Mono"', "monospace"],
      },
      // One trip down: dawn sky, plum city, then the sea. Water colours live with the projects in App.tsx.
      colors: {
        night: "#2b0b3f",
        plum: "#4b1660",
        rose: "#ff6f91",
        blush: "#ffc4d0",
        mango: "#ffc83d",
        mint: "#5ff0c0",
        lilac: "#b9a5ff",
        foam: "#dcf5f4",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
