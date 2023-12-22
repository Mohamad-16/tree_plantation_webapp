const { addDynamicIconSelectors } = require("@iconify/tailwind");

    module.exports = {
        content: ["./src/**/*.{html,ts}"],
        theme: {
            extend: {
            colors: {}
             
            },
        },
        plugins: [
            require("@tailwindcss/forms"),
            addDynamicIconSelectors({
            prefix:"i",
            iconSets: {
                hm: './src/assets/icon/icon.json',
            },
            }),
        ],
        };