const plugin = require('tailwindcss/plugin');

module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      backgroundImage: {
        'banner': "url('/assets/images/banner.png')",
      },
      colors: {
        // Hier wird die CSS-Variable auf einen Tailwind-Namen gemappt
        primary: 'var(--color-primary)',
        primaryBorder: 'var(--color-primary-border)',
        primaryBody: 'var(--color-primary-body)',
        primaryBodyBorder: 'var(--color-primary-body-border)',
        text: 'var(--color-text)',
      },
    },
  },
  plugins: [
    plugin(function ({addBase, theme}) {
      addBase({
        'body': {
          backgroundImage: theme('backgroundImage.banner'),
        },
        '[data-theme="light"]': {
          '--color-primary': '#ffffff', // Usage <nav class="bg-primary">
          '--color-text': '#000000',
          // Deine Variablen oder Styles hier
        },
        '[data-theme="dark"]': {
          '--color-primary': '#1a1a1a',
          '--color-text': '#ffffff',
        },
        '[data-theme="forest"]': {
          '--color-primary': '#fcf4d9',
          '--color-primary-border': '#e7c983',
          '--color-primary-body': '#fdf6e9',
          '--color-primary-body-border': '#f0dcc5',
          '--color-secondary': '#E9C46A',
          '--color-text': '#264653',
        },
        '[data-theme="winter"]': {
          '--color-primary': 'hsl(45 39% 69%)',
          '--color-secondary': 'rgb(120 210 50)',
          '--color-text': 'hsl(54 93% 96%)',
        },
      })
    }),
  ],
};
