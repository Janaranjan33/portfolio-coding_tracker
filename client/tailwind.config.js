/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: { extend: {
    fontFamily: {
      sans: ['DM Sans', 'ui-sans-serif', 'system-ui'],
      display: ['Space Grotesk', 'ui-sans-serif', 'system-ui']
    },
    colors: { accent: { 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed' } },
    boxShadow: { glow: '0 0 55px rgba(139,92,246,.18)' }
  }},
  plugins: []
};
