/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        eco: {
          primary: '#344e41',
          hover: '#3a5a40',
          highlight: '#588157',
          section: '#a3b18a',
          bg: '#fff8e7', // ✅ ONLY CHANGE (cream background)
        },
      },
      boxShadow: {
        soft: '0 12px 30px -18px rgba(52, 78, 65, 0.45)',
        softSm: '0 10px 22px -18px rgba(52, 78, 65, 0.35)',
      },
      transitionDuration: {
        300: '300ms',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeScaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        fadeScaleOut: {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(0.97)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 300ms ease-out',
        fadeScaleIn: 'fadeScaleIn 300ms ease-out',
        fadeScaleOut: 'fadeScaleOut 220ms ease-in',
        slideUp: 'slideUp 300ms ease-out',
      },
    },
  },
  plugins: [],
}