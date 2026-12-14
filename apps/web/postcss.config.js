export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
    ...(process.env.NODE_ENV === "production"
      ? {
          cssnano: {
            options: {
              discardComments: { removeAll: true },
            },
            disable: ["normalizeUnicode"],
          },
        }
      : {}),
  },
};
