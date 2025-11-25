/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      keyframes: {
        "drift-1": { "0%,100%": { transform: "translate(0,0)" }, "50%": { transform: "translate(20px,20px)" } },
        "drift-2": { "0%,100%": { transform: "translate(0,0)" }, "50%": { transform: "translate(-20px,15px)" } },
        "drift-3": { "0%,100%": { transform: "translate(0,0)" }, "50%": { transform: "translate(15px,-20px)" } },
      },
      animation: {
        "drift-1": "drift-1 12s ease-in-out infinite",
        "drift-2": "drift-2 14s ease-in-out infinite",
        "drift-3": "drift-3 16s ease-in-out infinite",
        "pulse-slow": "pulse 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
