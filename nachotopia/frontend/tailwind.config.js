/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        'brand-purple': '#A580FF',
        'brand-orange': '#FFB347',
        'brand-pink': '#FF69B4',
        'brand-mint': '#7EDEC4',
        'brand-navy': '#1A1B4B',
        'brand-dark': '#0F0F1A',
        'pastel-purple': '#F3EEFF',
        'pastel-orange': '#FFF4E6',
        'pastel-pink': '#FFE8F4',
        'pastel-mint': '#E6FAF6',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'brand': '0 8px 30px rgba(165, 128, 255, 0.3)',
        'brand-lg': '0 20px 60px rgba(165, 128, 255, 0.4)',
        'card': '0 4px 24px rgba(0,0,0,0.08)',
        'card-hover': '0 12px 40px rgba(0,0,0,0.16)',
      },
    },
  },
  plugins: [],
};
