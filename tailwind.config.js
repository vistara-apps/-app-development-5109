/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(263, 70%, 60%)',
          hover: 'hsl(263, 70%, 50%)',
        },
        accent: 'hsl(142, 76%, 45%)',
        success: 'hsl(142, 76%, 45%)',
        warning: 'hsl(38, 92%, 50%)',
        error: 'hsl(0, 72%, 55%)',
        bg: 'hsl(240, 10%, 4%)',
        surface: {
          DEFAULT: 'hsl(240, 8%, 10%)',
          hover: 'hsl(240, 8%, 14%)',
        },
        border: 'hsl(240, 6%, 20%)',
        text: {
          DEFAULT: 'hsl(0, 0%, 98%)',
          muted: 'hsl(240, 5%, 65%)',
        },
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(240, 10%, 2%, 0.4)',
        'glow': '0 0 20px hsla(263, 70%, 60%, 0.3)',
        'float': '0 12px 32px hsla(240, 10%, 2%, 0.5)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms ease-out',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'scale': 'scale 150ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scale: {
          '0%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}