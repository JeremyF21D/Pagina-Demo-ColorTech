/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        canvas: '#08080A',
        surface: '#121216',
        'surface-int': '#1A1A20',
        accent: { DEFAULT: '#FF3B1D', hover: '#E02E12' },
        txt: { DEFAULT: '#FFFFFF', secondary: '#A1A1AA', tertiary: '#71717A' },
        edge: 'rgba(255,255,255,0.08)',
        'edge-focus': 'rgba(255,59,29,0.50)',
      },
      borderRadius: {
        card: '16px',
        btn: '10px',
        pill: '9999px',
      },
      maxWidth: {
        container: '1280px',
      },
      letterSpacing: {
        display: '-0.03em',
        section: '-0.02em',
        label: '0.08em',
      },
      transitionTimingFunction: {
        decel: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
