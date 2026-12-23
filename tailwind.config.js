/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Archivo Variable"', "Archivo", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", '"Liberation Mono"', "monospace"],
      },
      // A ticket board: cool white wall, yellow ticket stock, blue stamp ink.
      // Values live in src/index.css so both themes share one set of names.
      colors: {
        wall: v("wall"),
        sheet: v("sheet"),
        tint: v("tint"),
        ink: v("ink"),
        soft: v("soft"),
        dim: v("dim"),
        stamp: v("stamp"),
        ticket: v("ticket"),
        "on-ticket": v("on-ticket"),
        line: "rgb(var(--ink) / 0.12)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
