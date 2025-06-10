/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        'primary': {
          50: '#eefbf3',
          100: '#d6f5e3',
          200: '#b0eacc',
          300: '#7dd9ac',
          400: '#4bbf87',
          500: '#30a46c',
          600: '#228456',
          700: '#1d6848',
          800: '#1b523c',
          900: '#184434',
          950: '#0c271e',
        },
        'secondary': {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#b9e5fe',
          300: '#7cd2fc',
          400: '#36bef8',
          500: '#0ca4e8',
          600: '#0283c6',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        'neutral': {
          50: '#f9fafb',
          100: '#f4f5f7',
          200: '#e5e7eb',
          300: '#d2d6dc',
          400: '#9fa6b2',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#252f3f',
          900: '#161e2e',
          950: '#0d1117',
        },
      },
      scale: {
        '102': '1.02',
      }
    },
  },
  plugins: [],
}
