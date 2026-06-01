/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF7F0',
        cream: '#F4EADB',
        beige: '#E8D8C3',
        blush: '#F6DCDC',
        peach: '#F7D9C4',
        apricot: '#F2C8A8',
        gold: '#D8A24A',
        'gold-soft': '#E7C277',
        ink: '#2B2622',
        charcoal: '#3A352F',
      },
      fontFamily: {
        display: ['"Gaegu"', '"Quicksand"', 'system-ui', 'sans-serif'],
        body: ['"Pretendard"', '"Quicksand"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(120, 95, 60, 0.25)',
        'soft-lg': '0 24px 50px -18px rgba(120, 95, 60, 0.32)',
        glow: '0 0 0 6px rgba(231, 194, 119, 0.18)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(3deg)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.25', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 92%, 100%': { transform: 'scaleY(1)' },
          '96%': { transform: 'scaleY(0.1)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        'fade-up': 'fade-up 0.7s ease-out both',
        blink: 'blink 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
