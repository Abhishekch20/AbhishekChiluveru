/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#fafaf7",
        soft: "#f0f0ea",
        ink: "#0d0d0d",
        line: "#e4e4dd",
        muted: "#6e6e68",
        volt: "#d4ff3f",
        cobalt: "#2348ff",
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        mono: ['"Geist Mono"', "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22,1,0.36,1)",
      },
    },
  },
  plugins: [],
}
