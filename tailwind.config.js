/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#111111',
          light: '#1a1a1a',
          dark: '#0a0a0a',
        },
        brown: {
          DEFAULT: '#1A120D',
          light: '#2a1f15',
          dark: '#0d0805',
        },
        gold: {
          DEFAULT: '#C89B3C',
          light: '#e0b854',
          dark: '#a07d2e',
          lightest: '#f0d27a',
        },
        cream: {
          DEFAULT: '#F5F5F5',
          dark: '#e0e0e0',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'shimmer': 'shimmer 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(200, 155, 60, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(200, 155, 60, 0.6)' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C89B3C 0%, #f0d27a 50%, #C89B3C 100%)',
        'dark-gradient': 'linear-gradient(180deg, #111111 0%, #1A120D 100%)',
      },
    },
  },
  plugins: [],
}
