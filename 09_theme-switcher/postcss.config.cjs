// module.exports = {
//   plugins: {
//     tailwindcss: {},
//     autoprefixer: {},
//   },
// }
// ...existing code...
module.exports = {
  plugins: {
    // use the new PostCSS package for Tailwind v4+
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}