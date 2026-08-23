/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#dbe6fe',
          200: '#bfd3fe',
          300: '#93b4fd',
          400: '#5f8bfa',
          500: '#3b63f5',
          600: '#2643e9',
          700: '#2032d4',
          800: '#212bab',
          900: '#212a87',
          950: '#171b52',
        },
        ink: {
          50: '#f6f7f9',
          100: '#eceef2',
          200: '#d4d8e1',
          300: '#aeb5c4',
          400: '#828ba1',
          500: '#636d85',
          600: '#4e566c',
          700: '#404658',
          800: '#262a37',
          900: '#171923',
          950: '#0d0e14',
        },
      },
      boxShadow: {
        soft: '0 2px 10px -2px rgba(15, 23, 42, 0.08)',
        card: '0 8px 30px -12px rgba(15, 23, 42, 0.18)',
        glow: '0 0 0 1px rgba(59,99,245,0.15), 0 8px 30px -8px rgba(59,99,245,0.45)',
      },
      backgroundImage: {
        'grid-slate': 'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'blob': 'blob 12s infinite ease-in-out',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(20px, -30px) scale(1.08)' },
          '66%': { transform: 'translate(-15px, 15px) scale(0.95)' },
        },
      },
    },
  },
  plugins: [],
};
