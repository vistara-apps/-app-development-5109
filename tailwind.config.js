/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        surface: 'hsl(240, 8%, 10%)',
        surfaceHover: 'hsl(240, 8%, 14%)',
        border: 'hsl(240, 6%, 20%)',
        text: 'hsl(0, 0%, 98%)',
        textMuted: 'hsl(240, 5%, 65%)',
        primary: 'hsl(263, 70%, 60%)',
        primaryHover: 'hsl(263, 70%, 50%)',
        accent: 'hsl(142, 76%, 45%)',
        success: 'hsl(142, 76%, 45%)',
        warning: 'hsl(38, 92%, 50%)',
        error: 'hsl(0, 72%, 55%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(240, 10%, 2%, 0.4)',
        'float': '0 12px 32px hsla(240, 10%, 2%, 0.5)',
        'glow': '0 0 20px hsla(263, 70%, 60%, 0.3)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}