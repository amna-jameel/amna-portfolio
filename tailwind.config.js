/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark Burgundy + Rose Palette with Electric Lime Accents
        burgundy: {
          950: '#0B0D0F',
          900: '#130D12', // Main background
          800: '#211720', // Card surfaces
          700: '#291923', // Secondary background
          600: '#3A2934', // Borders
        },
        rose: {
          primary: '#A85D78',   // Primary accent
          secondary: '#D9A7B8', // Secondary accent
          text: '#F5EFF2',      // Main text
          muted: '#A99BA3',     // Secondary text
        },
        lime: {
          accent: '#B6FF59',    // Electric lime highlight
        }
      },
      fontFamily: {
        heading: ['DM Sans', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      }
    },
  },
  plugins: [],
}