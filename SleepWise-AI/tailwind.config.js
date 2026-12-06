/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdf4',
          100: '#e1f7eb',
          200: '#c5eed8',
          300: '#99dec0',
          400: '#5fc59f',
          500: '#2ea87e',
          600: '#1b8b64',
          700: '#156f51',
          800: '#0d5c46', // Primary dark green from mockup
          900: '#064e3b',
          950: '#022c22',
        },
        sage: {
          50: '#f4fbf7',
          100: '#e8f5ee',
          200: '#d7ece1',
          300: '#badfcb',
          400: '#94cbb0',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(13, 92, 70, 0.05), 0 2px 6px -1px rgba(0, 0, 0, 0.02)',
        'card-hover': '0 10px 25px -4px rgba(13, 92, 70, 0.08), 0 4px 10px -2px rgba(0, 0, 0, 0.03)',
        'pill': '0 2px 10px rgba(13, 92, 70, 0.12)',
      }
    },
  },
  plugins: [],
}
