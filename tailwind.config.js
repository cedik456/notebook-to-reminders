/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        app: {
          bg: "#FAFAFA",
          surface: "#FFFFFF",
          ink: "#111827",
          muted: "#6B7280",
          line: "#E5E7EB",
          primary: "#2563EB",
          "primary-dark": "#1D4ED8",
          "primary-soft": "#EEF5FF",
          warm: "#FFF6DF",
          "warm-ink": "#8A5A00",
          camera: "#181818",
          paper: "#EFE4CF",
          "paper-ink": "#2B2924"
        }
      },
      borderRadius: {
        app: "18px",
        nav: "26px",
        control: "14px"
      },
      spacing: {
        page: "20px",
        nav: "68px",
        "touch-lg": "56px",
        "task-row": "52px",
        "check": "18px",
        "icon-sm": "30px",
        "paper-preview": "430px"
      },
      boxShadow: {
        soft: "0 8px 20px rgba(17, 24, 39, 0.08)"
      },
      fontFamily: {
        handwriting: ["Georgia"]
      }
    }
  },
  plugins: []
};
