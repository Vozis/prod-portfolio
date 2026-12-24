const colors = require('tailwindcss/colors');
const plugin = require('tailwindcss/plugin');

const primary = '#C43E2E';

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  safelist: [
    'animate-pulse',
    'bg-gray-100',
    'bg-gray-200',
    'rounded-lg',
    'text-red-900',
    'border-red-900',
  ],
  theme: {
    colors: {
      primary,
      transparent: colors.transparent,
      black: colors.black,
      white: colors.white,
      gray: {
        100: '#f5f5f5',
        200: '#e5e5e5',
        300: '#d4d4d4',
        400: '#a3a3a3',
        500: '#737373',
        600: '#525252',
        700: '#404040',
        800: '#262626',
        900: '#171717',
        950: '#0D0D0D',
      },
      red: {
        700: '#C43E2E',
        900: '#7f1d1d', // Добавляем недостающий цвет для Navigation
      },
      yellow: {
        700: '#E6BF5D',
      },
    },
    extend: {
      gridTemplateAreas: {
        'layout': [
          'header',
          'main',
          'footer',
        ],
      },
      gridTemplateColumns: {
        'layout': '1fr',
      },
      gridTemplateRows: {
        'layout': 'auto 1fr auto',
      },
      spacing: {
        0.5: '0.125rem',
        layout: '2.75rem',
      },
      fontSize: {
        '2lg': '1.38rem',
      },
      borderRadius: {
        image: '0.5rem',
        layout: '0.8rem',
      },
      transitionTimingFunction: {
        DEFAULT: 'ease-in-out',
      },
      transitionDelay: {
        DEFAULT: '200ms',
      },
      zIndex: {
        1: '1',
        2: '2',
        3: '3',
        4: '4',
        5: '5',
        6: '6',
        7: '7',
        8: '8',
      },
      keyframes: {
        fade: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        scaleIn: {
          '0%': {
            opacity: 0,
            transform: 'scale(0.9)',
          },
          '50%': {
            opacity: 0.3,
          },
          '100%': {
            opacity: 1,
            transform: 'scale(1)',
          },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        fade: 'fade .5s ease-in-out',
        scaleIn: 'scaleIn .35s ease-in-out',
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [
    require('@savvywombat/tailwindcss-grid-areas'),
    require('@shrutibalasa/tailwind-grid-auto-fit'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
    require('@tailwindcss/forms'),
    plugin(({ addComponents, theme, addUtilities }) => {
      addComponents({
        '.btn-primary': {
          backgroundColor: theme('colors.primary'),
          color: theme('colors.white'),
          borderRadius: '0.65rem',
          transition: 'background-color .2s ease-in-out',
          '&:hover': {
            backgroundColor: '#C53E2E',
          },
        },
        '.text-link': {
          borderRadius: theme('borderRadius.layout'),
          color: theme('colors.white'),
          textDecoration: 'none',
          backgroundColor: theme('colors.gray.900'),
          boxShadow: theme('boxShadow.lg'),
        },
        '.air-block': {
          borderRadius: theme('borderRadius.layout'),
          color: theme('colors.white'),
          backgroundColor: theme('colors.gray.950'),
          boxShadow: theme('boxShadow.lg'),
        },
      }),
        addUtilities({
          '.text-shadow': {
            textShadow: '1px 1px rgba(0, 0, 0, 0.4)',
          },
          '.outline-border-none': {
            outline: 'none',
            border: 'none',
          },
          '.flex-center-between': {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          },
          '.image-like-bg': {
            objectPosition: 'top',
            objectFit: 'cover',
            pointerEvents: 'none',
          },
          '.-translate-y-5': {
            transform: 'translateY(-5px)',
          },
          '.cover-bg': {
            backgroundImage:
              'linear-gradient(99.03deg, #FBED96 -1%, #ABECD6 92.31%)',
            boxShadow:
              '0px 4px 12px rgba(0, 0, 0, 0.1), 0px 23px 30px rgba(171, 236, 214, 0.2)',
          },
        });
    }),
  ],
};
