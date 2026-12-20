/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#060B11',
          surface: '#0B121B',
          card: '#0F1722',
          border: 'rgba(16, 185, 129, 0.16)',
          emerald: {
            DEFAULT: '#10B981',
            50: '#ECFDF5',
            100: '#D1FAE5',
            300: '#6EE7B7',
            400: '#34D399',
            500: '#10B981',
            600: '#059669',
            700: '#047857',
            glow: '#00E599',
          },
          crimson: {
            DEFAULT: '#EF4444',
            500: '#EF4444',
            600: '#DC2626',
          },
          lightBg: '#F6F8F7',
          lightCard: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'spin-slow': 'spin 28s linear infinite',
        'spin-reverse-slow': 'spinReverse 34s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.04)' },
        },
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      boxShadow: {
        'emerald-glow': '0 10px 30px -10px rgba(16, 185, 129, 0.35)',
        'emerald-lg': '0 20px 60px -15px rgba(16, 185, 129, 0.45)',
        'crimson-glow': '0 10px 30px -10px rgba(239, 68, 68, 0.3)',
        card: '0 8px 30px -12px rgba(15, 23, 42, 0.12)',
        'card-dark': '0 18px 45px -20px rgba(0, 0, 0, 0.75)',
      },
    },
  },
  plugins: [],
};
