import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      keyframes: {
        'fade-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          },
        },
        'float': {
          '0%, 100%': {
            transform: 'translateY(0)'
          },
          '50%': {
            transform: 'translateY(-10px)'
          }
        }
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
      },
      colors: {
        bgBlue: {
          100: "#182a43",
          200: "#182a43",
          300: "#0e1725",
          400: "#182a43",
          500: "#0e1725",
        },
        newBlue: {
          100: "#182a43",
          200: "#0da2e7",
          300: "#0da2e7",
        },
        homePageGray: {
          100: "#0e1725",
        },
        buttonBlue: {
          100: "#0da2e7",
        },
        cardBlue: {
          100: "#182a43",
        },
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        mytheme: {
          primary: "#0da2e7",
          "primary-content": "#0e1725",
          secondary: "#182a43",
          "secondary-content": "#f8fafc",
          accent: "#0da2e7",
          "accent-content": "#0e1725",
          neutral: "#182a43",
          "base-100": "#0e1725",
          "base-content": "#f8fafc",
          info: "#2563eb",
          success: "#3B82F6",
          warning: "#facc15",
          error: "#ef4444",
        },
      },
    ],
  },
};

export default config;
