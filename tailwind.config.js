/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium Gold × Mahogany — Telangana Heritage Palette
        brand: {
          50:  '#fdf8f0',
          100: '#f5e8cc',
          200: '#edd2a3',
          300: '#EFD2B0',  // soft cream-gold
          400: '#FFC570',  // warm amber
          500: '#CDB885',  // signature gold
          600: '#b89a5e',
          700: '#9c7e45',
          800: '#7f6234',
          900: '#6E5034',  // rich mahogany brown
          950: '#4b3420',
        },
        dark: {
          bg:     '#140e07',   // near-black warm
          card:   '#1e1509',   // dark warm card
          border: '#3d2d18',   // dark warm border
        }
      },
      fontFamily: {
        sans:    ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
