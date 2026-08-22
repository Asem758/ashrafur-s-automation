/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#090D16',
          card: '#111827',
          border: 'rgba(16, 185, 129, 0.15)',
          emerald: {
            DEFAULT: '#10B981',
            50: '#ECFDF5',
            100: '#D1FAE5',
            400: '#34D399',
            500: '#10B981',
            600: '#059669',
            700: '#047857',
             glow: '#00FF9D',
          },
          crimson: {
            DEFAULT: '#EF4444',
            500: '#EF4444',
            600: '#DC2626',
          },
          lightBg: '#F8FAFC',
          lightCard: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', filter: 'blur(20px)' },
          '50%': { opacity: '0.8', filter: 'blur(30px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        'emerald-glow': '0 0 25px -5px rgba(16, 185, 129, 0.3)',
        'emerald-lg': '0 0 50px -10px rgba(16, 185, 129, 0.4)',
        'crimson-glow': '0 0 25px -5px rgba(239, 68, 68, 0.3)',
      },
    },
  },
  plugins: [],
};
