/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Instrument Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "ui-serif", "Georgia", "serif"],
      },
      // An engineer's notebook: warm paper by day, the same desk under a lamp by night.
      // Values live in src/index.css so both themes share one set of names.
      colors: {
        paper: v("paper"),
        sheet: v("sheet"),
        tint: v("tint"),
        ink: v("ink"),
        soft: v("soft"),
        dim: v("dim"),
        pen: v("pen"),
        "on-pen": v("on-pen"),
        line: "rgb(var(--ink) / 0.1)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
