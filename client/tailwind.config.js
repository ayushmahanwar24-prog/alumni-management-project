/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172033",
        muted: "#64748b",
        line: "#e2e8f0",
        surface: "#f8fafc",
        brand: {
          50: "#eef6ff",
          100: "#d9ebff",
          500: "#2f7de1",
          600: "#2467c6",
          700: "#1f57a6"
        }
      },
      boxShadow: {
        soft: "0 12px 32px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};
