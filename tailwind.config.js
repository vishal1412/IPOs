/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: 'var(--color-border)', // gray-200
        input: 'var(--color-input)', // gray-200
        ring: 'var(--color-ring)', // blue-900
        background: 'var(--color-background)', // gray-50
        foreground: 'var(--color-foreground)', // gray-900
        surface: 'var(--color-surface)', // gray-100
        primary: {
          DEFAULT: 'var(--color-primary)', // blue-900
          foreground: 'var(--color-primary-foreground)', // white
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', // blue-700
          foreground: 'var(--color-secondary-foreground)', // white
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', // red-600
          foreground: 'var(--color-destructive-foreground)', // white
        },
        muted: {
          DEFAULT: 'var(--color-muted)', // gray-100
          foreground: 'var(--color-muted-foreground)', // gray-600
        },
        accent: {
          DEFAULT: 'var(--color-accent)', // green-600
          foreground: 'var(--color-accent-foreground)', // white
        },
        popover: {
          DEFAULT: 'var(--color-popover)', // white
          foreground: 'var(--color-popover-foreground)', // gray-900
        },
        card: {
          DEFAULT: 'var(--color-card)', // white
          foreground: 'var(--color-card-foreground)', // gray-900
        },
        success: {
          DEFAULT: 'var(--color-success)', // green-600
          foreground: 'var(--color-success-foreground)', // white
        },
        warning: {
          DEFAULT: 'var(--color-warning)', // orange-400
          foreground: 'var(--color-warning-foreground)', // gray-900
        },
        error: {
          DEFAULT: 'var(--color-error)', // red-600
          foreground: 'var(--color-error-foreground)', // white
        },
        brand: {
          primary: 'var(--color-brand-primary)', // blue-800
          'primary-foreground': 'var(--color-brand-primary-foreground)', // white
          secondary: 'var(--color-brand-secondary)', // green-600
          'secondary-foreground': 'var(--color-brand-secondary-foreground)', // white
        },
        conversion: {
          accent: 'var(--color-conversion-accent)', // red-600
          'accent-foreground': 'var(--color-conversion-accent-foreground)', // white
        },
        trust: {
          builder: 'var(--color-trust-builder)', // indigo-500
          'builder-foreground': 'var(--color-trust-builder-foreground)', // white
        },
        advisory: {
          orange: 'var(--color-advisory-orange)', // orange-600
          'orange-foreground': 'var(--color-advisory-orange-foreground)', // white
        },
        text: {
          primary: 'var(--color-text-primary)', // gray-900
          secondary: 'var(--color-text-secondary)', // gray-600
          authority: 'var(--color-text-authority)', // slate-900
          intelligent: 'var(--color-text-intelligent)', // slate-500
        },
      },
      fontFamily: {
        sans: ['Source Sans Pro', 'sans-serif'],
        heading: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem",
      },
      boxShadow: {
        'minimal': '0 4px 12px rgba(27, 54, 93, 0.08)',
        'strong': '0 8px 24px rgba(27, 54, 93, 0.12)',
        'premium': '0 20px 40px rgba(37, 99, 235, 0.15)',
        'trust': '0 0 20px rgba(16, 185, 129, 0.3)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "pulse-data": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.02)", opacity: "0.9" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-data": "pulse-data 2s ease-in-out infinite",
        "fade-in": "fade-in 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      },
      transitionDuration: {
        '300': '300ms',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}