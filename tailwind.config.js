/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '4rem',
        xl: '5rem',
        '2xl': '6rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px',
      },
    },
    extend: {
      colors: {
        primary: {
          50: '#eaf1ff',
          100: '#d4e2ff',
          200: '#a8c4ff',
          300: '#7ba6ff',
          400: '#4f88ff',
          500: '#236aff',
          600: '#1a54cc',
          700: '#133e99',
          800: '#0c2966',
          900: '#061433',
        },
        secondary: {
          50: '#f1f5fa',
          100: '#e2eaf5',
          200: '#b6c8e2',
          300: '#8ba6cf',
          400: '#5f84bc',
          500: '#3452a3',
          600: '#2a4282',
          700: '#1f3162',
          800: '#152141',
          900: '#0a1021',
        },
        neutral: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
        brand: '#05012B',
        accent: '#FF3062',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      fontWeight: {
        extrabold: '800',
        black: '900',
      },
      borderRadius: {
        button: '0.75rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        blue: '0 4px 24px 0 rgba(59,130,246,0.15)',
        card: '0 2px 16px 0 rgba(30,41,59,0.08)',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
      },
    },
  },
  plugins: [],
};
