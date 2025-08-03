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
        ms: '320px', // mobile small
        mm: '375px', // mobile medium
        mlg: '425px', // mobile large
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
        'max-ms': { max: '319px' },
        'max-mm': { max: '374px' },
        'max-ml': { max: '424px' },
        'max-sm': { max: '639px' },
        'max-md': { max: '767px' },
        'max-lg': { max: '1023px' },
        'max-xl': { max: '1279px' },
        'max-2xl': { max: '1535px' },
      },
    },
    extend: {
      fontFamily: {
        raleway: ['Raleway', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
      },
      colors: {
        blue: '#2523E3',
        lightBlue: '#0FBCF9',
        gray: '#808E9B',
        green: '#808E9B',
        mint: '#808E9B',
        orange: '#FFA801',
        pink: '#F53B57',
        red: '#FF3F34',
        yellow: '#FFD32A',
        primaryLabel: '#000000',
        secondaryLabel: '#999999',
        tertiaryLabel: '#BFBFBF',
        quaternaryLabel: '#D9D9D9',
        background: '#FFFFFF',
        secondaryBackground: '#F2F2F7',
        tertiaryBackground: '#FFFFFF',
        primary: {
          blue: '#2523e3',
          red: '#96271c',
          DEFAULT: '#2523e3',
        },
        accent: {
          blue: '#aecbe3',
          DEFAULT: '#aecbe3',
        },
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
        status: {
          success: '#10b981',
          warning: '#f59e0b',
          error: '#ef4444',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
      },
      fontWeight: {
        extrabold: '800',
        black: '900',
      },
      borderRadius: {
        button: '0.75rem',
        '2xl': '1.5rem',
        card: '20px',
      },
      padding: {
        card: '1.5rem', // 24px iç padding
      },
      boxShadow: {
        blue: '0 4px 24px 0 rgba(59,130,246,0.15)',
        card: [
          '0px 0px 0px 1px rgba(0, 0, 0, 0.06)',
          '0px 1px 1px -0.5px rgba(0, 0, 0, 0.06)',
          '0px 3px 3px -1.5px rgba(0, 0, 0, 0.06)',
          '0px 6px 6px -3px rgba(0, 0, 0, 0.06)',
          '0px 12px 12px -6px rgba(0, 0, 0, 0.06)',
          '0px 24px 24px -12px rgba(0, 0, 0, 0.06)',
        ].join(', '),
      },
    },
  },
  plugins: [
    function ({ addComponents, theme }) {
      addComponents({
        '.card': {
          borderRadius: theme('borderRadius.card'),
          padding: theme('padding.card'),
          boxShadow: theme('boxShadow.card'),
          backgroundColor: '#fff',
        },
      });
    },
  ],
};
