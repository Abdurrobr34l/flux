/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "glass-light": "rgba(255, 255, 255, 0.3)",
        "glass-dark": "rgba(30, 30, 30, 0.3)",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        light: {
          primary: "#3b82f6",
          secondary: "#6b7280",
          accent: "#10b981",
          neutral: "#f9fafb",
          "base-100": "#ffffff",
          info: "#2094f3",
          success: "#009485",
          warning: "#ff9900",
          error: "#ff5724",
        },
        dark: {
          primary: "#00bcd4",
          secondary: "#a1a1a1",
          accent: "#10b981",
          neutral: "#121212",
          "base-100": "#1e1e1e",
          info: "#2094f3",
          success: "#009485",
          warning: "#ff9900",
          error: "#ff5724",
        },
      },
    ],
  },
};
