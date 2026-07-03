export default {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "var(--color-ink)",
        muted: "var(--color-muted)",
        line: "var(--color-line)",
        surface: "var(--color-surface)",
        brand: {
          50: "var(--color-brand-50)",
          700: "var(--color-brand-700)",
          800: "var(--color-brand-800)"
        }
      }
    }
  },
  plugins: []
};
