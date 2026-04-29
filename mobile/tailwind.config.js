/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx}", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        wine: "#6b2138",
        ink: "#2c1c1b",
        parchment: "#f3ecde",
        linen: "#e6d5bf",
        cedar: "#8f674c",
        bronze: "#b99068",
      },
    },
  },
  plugins: [],
};
