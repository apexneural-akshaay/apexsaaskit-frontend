/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#1AAB12',
        'primary-hover': '#16941A',
        'black1': 'rgb(52, 58, 64)',  //# black colour bg change
        'gray1': '#7B7E83',
        'gray2': '#808389',
        'gray3': '#4D525A',
        'gray4': '#5A5E66',
        'borderlight': '#E5E7EB', 
        'borderdark': '#1F2937',
        'card-light': '#FFFFFF',
        'card-dark': '#0C0E14',
      },
      fontFamily: {
        'inter': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      boxShadow: {
        'soft': '0 2px 15px rgba(0, 0, 0, 0.05)',
        'medium': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'hard': '0 10px 40px rgba(0, 0, 0, 0.12)',
        'glow': '0 0 20px rgba(26, 171, 18, 0.3)',
      },
    },
  },
  plugins: [],
}
