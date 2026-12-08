import type { Config } from "tailwindcss";

// Kalamkari design language (see ../DESIGN.md). Neutral grays, radii and
// shadows are remapped so existing utility classes inherit the palette.
const config: Config = {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        heading: "var(--heading)",
        accent: {
          DEFAULT: '#9E2B1E',
          dark: '#7A2218',
        },
        neutral: {
          50: '#F5EEDC',
          100: '#F5EEDC',
          200: '#CDBF9F',
          300: '#CDBF9F',
          400: '#6B5A48',
          500: '#6B5A48',
          600: '#6B5A48',
          700: '#4A3B2E',
          800: '#4A3B2E',
          900: '#241A14',
          950: '#241A14',
        },
      },
      fontFamily: {
        serif: ['var(--font-lora)', 'Georgia', 'serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        mono: ['var(--k-mono)', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        none: '0',
        sm: '0',
        DEFAULT: '0',
        md: '0',
        lg: '0',
        xl: '0',
        '2xl': '0',
        '3xl': '0',
      },
      boxShadow: {
        sm: 'none',
        DEFAULT: 'none',
        md: 'none',
        lg: 'none',
        xl: 'none',
        '2xl': 'none',
      },
    },
  },
  plugins: [],
};
export default config;
