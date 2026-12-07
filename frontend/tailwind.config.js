/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warna utama — kontras tinggi (12.5:1)
        primary:    '#003366',
        'primary-hover': '#002244',
        text:       '#1A1A1A',
        bg:         '#FFFFFF',

        // Risiko
        'risk-low':    '#28A745',
        'risk-medium': '#FFC107',
        'risk-high':   '#DC3545',

        // Error
        'error-text': '#DC3545',
        'error-bg':   '#FFF9E6',

        // Netral
        muted:       '#6B7280',
        border:      '#D1D5DB',
        surface:     '#F9FAFB',
      },
      fontSize: {
        // Ergonomi kognitif lansia
        'body':    ['18px', { lineHeight: '1.6' }],
        'heading': ['24px', { lineHeight: '1.4' }],
        'title':   ['32px', { lineHeight: '1.3' }],
        'display': ['40px', { lineHeight: '1.2' }],
        'small':   ['16px', { lineHeight: '1.5' }],
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      spacing: {
        'touch': '56px',   // Min touch target
      },
      minHeight: {
        'touch': '56px',
      },
      minWidth: {
        'touch': '56px',
      },
      borderRadius: {
        'xl2': '16px',
      },
    },
  },
  plugins: [],
};
