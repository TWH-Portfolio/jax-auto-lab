/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'steel-deep': 'hsl(220 45% 7%)',
        'steel-mid': 'hsl(220 40% 10%)',
        'steel-light': 'hsl(220 35% 14%)',
        brass: 'hsl(38 85% 55%)',
        'brass-dim': 'hsl(38 60% 40%)',
        bone: 'hsl(40 30% 92%)',
        rust: 'hsl(15 70% 50%)',
        concrete: 'hsl(40 8% 75%)',
      },
      fontFamily: {
        display: ['Oswald', 'Impact', 'sans-serif'],
        body: ['Archivo', 'system-ui', 'sans-serif'],
        ui: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        none: '0px',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'ken-burns': {
          from: { transform: 'scale(1)' },
          to: { transform: 'scale(1.06)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.4,0,0.2,1) both',
        'fade-up-1': 'fade-up 0.5s cubic-bezier(0.4,0,0.2,1) 0.1s both',
        'fade-up-2': 'fade-up 0.5s cubic-bezier(0.4,0,0.2,1) 0.2s both',
        'fade-up-3': 'fade-up 0.5s cubic-bezier(0.4,0,0.2,1) 0.3s both',
        'ken-burns': 'ken-burns 12s ease-out forwards',
      },
    },
  },
  plugins: [],
}
