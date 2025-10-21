import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A1A40', // Navy Blue
        'primary-light': '#2D2D5F',
        accent: '#00A8E8', // Sky Blue
        'accent-warm': '#FF7A59', // Warm Orange
        'accent-turquoise': '#67C6E3', // Turquoise
        'accent-gold': '#FDB515', // Gold
        background: '#FFFFFF',
        'background-light': '#F5F7FA',
      },
      fontFamily: {
        sans: ['Open Sans', 'system-ui', 'sans-serif'],
        display: ['Inter', 'FF Mark', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'body': '18px',
        'body-lg': '20px',
      },
      spacing: {
        'section': '40px',
        'section-lg': '60px',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounce 2s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'slide-in': 'slideIn 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 0px rgba(0, 168, 232, 0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(0, 168, 232, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
