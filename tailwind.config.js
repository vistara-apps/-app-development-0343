/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(232, 70%, 5%)',
        'accent': 'hsl(150, 70%, 55%)',
        'primary': 'hsl(232, 70%, 60%)',
        'surface': 'hsl(232, 70%, 10%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(0, 0%, 70%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(232, 70%, 70%, 0.15)',
        'modal': '0 16px 40px hsla(232, 70%, 70%, 0.20)',
      },
    },
  },
  plugins: [],
}