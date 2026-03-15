/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#E8457A',        /* Rosa pink — cor principal */
        secondary: '#FFF0F5',      /* Blush branco — cor secundária */
        accent: '#7C3263',         /* Ameixa/Mauve — cor complementar */
        dark: '#1C0F18',           /* Quase preto com subtom rosado */
        'text-main': '#3D2030',    /* Cinza escuro com toque rosado */
        bg: '#F9EEF3',             /* Rosa off-white — base levemente rosada */
        'primary-dark': '#C93368', /* Rosa pink escuro — hover/active */
        'accent-dark': '#5C2249',  /* Ameixa escura */
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        lato: ['Lato', 'sans-serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #E8457A 0%, #FF85B3 100%)',
        'gradient-soft': 'linear-gradient(180deg, #F9EEF3 0%, #FFF0F5 100%)',
        'gradient-comp': 'linear-gradient(135deg, #7C3263 0%, #E8457A 100%)',
      },
      boxShadow: {
        soft: '0 4px 20px rgba(232, 69, 122, 0.12)',
        'soft-lg': '0 8px 40px rgba(232, 69, 122, 0.20)',
        card: '0 2px 12px rgba(28, 15, 24, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      screens: {
        xs: '375px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
    },
  },
  plugins: [],
}
