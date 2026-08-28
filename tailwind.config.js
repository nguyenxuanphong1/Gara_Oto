/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#DC2626',
          dark: '#B91C1C',
        },
        dark: {
          DEFAULT: '#0F172A',
          surface: '#1E293B',
          border: '#334155',
        },
        muted: '#94A3B8',
      },
      fontFamily: {
        display: ['"Oswald"', 'sans-serif'],
        body: ['"Be Vietnam Pro"', 'sans-serif'],
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
      },
    },
  },
  plugins: [],
}