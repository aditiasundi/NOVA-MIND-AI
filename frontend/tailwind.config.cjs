module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glass: '0 20px 50px rgba(15, 23, 42, 0.12)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(79, 70, 229, 0.16), transparent 40%), radial-gradient(circle at 10% 20%, rgba(16, 185, 129, 0.18), transparent 25%)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
