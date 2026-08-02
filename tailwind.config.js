/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          maroon: "#7B1E1E",
          maroonDark: "#611717",
          gold: "#F5B400",
          goldDark: "#D99E00",
          cream: "#FAF9F6",
        },
        ink: "#292524",
        muted: "#78716C",
        border: "#E7E5E4",
      },
      fontFamily: {
        display: ["'Sora'", "'Inter'", "sans-serif"],
        "mono-em": ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
