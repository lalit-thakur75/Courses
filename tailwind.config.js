/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#2563eb',
          pink: '#ec4899',
          purple: '#7c3aed',
          navy: '#081223',
          ink: '#09111f',
        },
      },
      boxShadow: {
        soft: '0 20px 60px rgba(37, 99, 235, 0.12)',
        glass: '0 18px 50px rgba(15, 23, 42, 0.18)',
      },
      backgroundImage: {
        'brand-gradient':
          'linear-gradient(135deg, rgba(37,99,235,0.95), rgba(236,72,153,0.88), rgba(124,58,237,0.92))',
      },
    },
  },
  plugins: [],
}
