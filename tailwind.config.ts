import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0066CC',
          dark: '#003D7A',
          light: '#E6F2FF',
        },
        success: '#00A86B',
        warning: '#FFA500',
        error: '#D32F2F',
        gray: {
          900: '#1A1A1A',
          700: '#4A4A4A',
          500: '#8C8C8C',
          300: '#D1D5DB',
          100: '#F3F4F6',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
