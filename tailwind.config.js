/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'stripe-navy': '#0a2540',
        'stripe-dark': '#0d1b2e',
        'stripe-blue': '#635bff',
        'stripe-blue-light': '#7b73ff',
        'stripe-blue-mid': '#4f46e5',
        'stripe-node': '#1a3a5c',
        'stripe-node-border': '#2a4a6c',
        'stripe-purple': '#5851d8',
        'stripe-purple-dark': '#3d35a8',
        'stripe-text': '#c8d8f0',
        'stripe-text-dim': '#8aa3bf',
        'stripe-cyan': '#00d4ff',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
