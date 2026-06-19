/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-blue':       '#2B5FD9',
        'brand-blue-dark':  '#1E3E85',
        'hero-grad-from':   '#1E3E85',
        'hero-grad-to':     '#336DA6',
        'accent-cyan':      '#52B4DA',
        'heading-navy':     '#11142D',
        'body-gray':        '#6B7384',
        'eyebrow-bg':       '#C2EEFF',
        'section-lavender': '#EEF1FE',
        'card-white':       '#FFFFFF',
        'check-blue':       '#2BA9E0',
        'x-gray':           '#B7C0CE',
        'border-light':     '#E6EAF2',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      fontSize: {
        'h1-hero':   ['53px',  { lineHeight: '1.15', fontWeight: '700' }],
        'h1-mob':    ['32px',  { lineHeight: '1.15', fontWeight: '700' }],
        'body-hero': ['20px',  { lineHeight: '1.6',  fontWeight: '500' }],
        'eyebrow':   ['15px',  { lineHeight: '1.4',  fontWeight: '500' }],
        'h2':        ['40px',  { lineHeight: '1.2',  fontWeight: '500' }],
        'h2-mob':    ['28px',  { lineHeight: '1.2',  fontWeight: '500' }],
        'body-lg':   ['19px',  { lineHeight: '1.7',  fontWeight: '400' }],
        'body-mob':  ['16px',  { lineHeight: '1.7',  fontWeight: '400' }],
        'mini-h3':   ['16px',  { lineHeight: '1.5',  fontWeight: '500' }],
        'btn':       ['16px',  { lineHeight: '1',    fontWeight: '600' }],
        'faq-q':     ['19px',  { lineHeight: '1.5',  fontWeight: '500' }],
        'faq-a':     ['19px',  { lineHeight: '1.7',  fontWeight: '400' }],
      },
      maxWidth: {
        container: '1068px',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #2C5FCB 0%, #3C7BD9 100%)',
      },
    },
  },
  plugins: [],
};
