/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#EF4444',
          DEFAULT: '#DC2626', // Đỏ chủ đạo sắc nét
          dark: '#B91C1C',
        },
        // Tone sáng cao cấp (Light Luxury & Clean Garage)
        light: {
          bg: '#F8FAFC',      // Nền chính sáng dịu mắt (Slate 50)
          surface: '#FFFFFF', // Nền card/box trắng tinh
          border: '#E2E8F0',  // Đường viền xám nhẹ thanh lịch
        },
        // Tone tối cho chữ & độ tương phản
        dark: {
          DEFAULT: '#0F172A', // Chữ tiêu đề chính (Slate 900)
          surface: '#1E293B',
          border: '#CBD5E1',
        },
        muted: '#64748B',     // Chữ mô tả / đoạn văn (Slate 500)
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