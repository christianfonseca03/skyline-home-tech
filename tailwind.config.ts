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
          100: "#3B4B5E",
          200: "#2D3A48",
          300: "#1D232A",
          400: "#3B82F6",
          500: "#172554",
        },
        newBlue: {
          100: "#111827",
          200: "#1E3A8A",
          300: "#3B82F6",
        },
        homePageGray: {
          100: "#1F2937",
        },
        buttonBlue: {
          100: "#1E40AF",
        },
        cardBlue: {
          100: "#3B4B5E",
        },
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        mytheme: {
          // 👇 FAÇA ASSIM:
          primary: "#1E40AF",
          secondary: "#3B4B5E",
          accent: "#1D4ED8",
          neutral: "#1D232A",
          "base-100": "#FFFFFF",
          info: "#2563eb", // <- aqui você muda o alert-info
          success: "#3B82F6",
          warning: "#facc15",
          error: "#ef4444",
        },
      },
    ],
  },
};

export default config;
