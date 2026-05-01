/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0A0E14",
          panel: "#10151D",
          elevated: "#161C26",
          hover: "#1C2331",
        },
        border: {
          DEFAULT: "#1F2937",
          strong: "#2D3748",
        },
        text: {
          primary: "#E5E9F0",
          secondary: "#8B95A7",
          muted: "#5A6478",
        },
        accent: {
          cyan: "#22D3EE",
          green: "#10B981",
          amber: "#F59E0B",
          red: "#EF4444",
          violet: "#8B5CF6",
          blue: "#3B82F6",
        },
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};
