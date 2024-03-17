const { addDynamicIconSelectors } = require("@iconify/tailwind");

module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      screens: {
        "lg-custom": "1400px",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      colors: {},
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    addDynamicIconSelectors({
      prefix: "i",
      iconSets: {
        hm: "./src/assets/icon/icon.json",
      },
    }),
  ],
};
