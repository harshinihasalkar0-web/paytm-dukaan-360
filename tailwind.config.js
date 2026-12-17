/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paytm: {
          navy: '#002970',
          navyDark: '#001B4D',
          cyan: '#00BAF2',
          cyanLight: '#E5F8FE',
          cyanSoft: '#B8ECFC',
          blue: '#0066CC',
          slate: '#F5F7FA',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(0, 41, 112, 0.06), 0 1px 2px -1px rgba(0, 41, 112, 0.04)',
        elevated: '0 8px 24px -4px rgba(0, 41, 112, 0.08)',
      },
    },
  },
  plugins: [],
}
