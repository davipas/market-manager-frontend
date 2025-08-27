import {heroui} from "@heroui/theme";

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      fontSize: {
        base: ["14px", {lineHeight: "1.5"}],
      },
      fontWeight: {
        normal: "400",
        medium: "500",
      },
      colors: {
        // Light mode colors
        background: {
          DEFAULT: "#ffffff",
          dark: "oklch(0.145 0 0)",
        },
        foreground: {
          DEFAULT: "oklch(0.145 0 0)",
          dark: "oklch(0.985 0 0)",
        },
        primary: {
          DEFAULT: "#2563eb",
          dark: "#3b82f6",
          foreground: {
            DEFAULT: "#ffffff",
            dark: "#ffffff",
          },
        },
        secondary: {
          DEFAULT: "oklch(0.95 0.0058 264.53)",
          dark: "oklch(0.269 0 0)",
          foreground: {
            DEFAULT: "#030213",
            dark: "oklch(0.985 0 0)",
          },
        },
        muted: {
          DEFAULT: "#ececf0",
          dark: "oklch(0.269 0 0)",
          foreground: {
            DEFAULT: "#717182",
            dark: "oklch(0.708 0 0)",
          },
        },
        accent: {
          DEFAULT: "#e9ebef",
          dark: "oklch(0.269 0 0)",
          foreground: {
            DEFAULT: "#030213",
            dark: "oklch(0.985 0 0)",
          },
        },
        destructive: {
          DEFAULT: "#d4183d",
          dark: "oklch(0.396 0.141 25.723)",
          foreground: {
            DEFAULT: "#ffffff",
            dark: "oklch(0.637 0.237 25.331)",
          },
        },
        border: {
          DEFAULT: "rgba(0, 0, 0, 0.1)",
          dark: "oklch(0.269 0 0)",
        },
        input: {
          DEFAULT: "transparent",
          dark: "oklch(0.269 0 0)",
          background: {
            DEFAULT: "#f3f3f5",
            dark: "oklch(0.269 0 0)",
          },
        },
        ring: {
          DEFAULT: "#2563eb",
          dark: "#3b82f6",
        },
        card: {
          DEFAULT: "#ffffff",
          dark: "oklch(0.145 0 0)",
          foreground: {
            DEFAULT: "oklch(0.145 0 0)",
            dark: "oklch(0.985 0 0)",
          },
        },
        popover: {
          DEFAULT: "oklch(1 0 0)",
          dark: "oklch(0.145 0 0)",
          foreground: {
            DEFAULT: "oklch(0.145 0 0)",
            dark: "oklch(0.985 0 0)",
          },
        },
        switch: {
          background: {
            DEFAULT: "#cbced4",
            dark: "oklch(0.269 0 0)",
          },
        },
        sidebar: {
          DEFAULT: "#f8fafc",
          dark: "oklch(0.205 0 0)",
          foreground: {
            DEFAULT: "oklch(0.145 0 0)",
            dark: "oklch(0.985 0 0)",
          },
          primary: {
            DEFAULT: "#2563eb",
            dark: "#3b82f6",
            foreground: {
              DEFAULT: "#ffffff",
              dark: "oklch(0.985 0 0)",
            },
          },
          accent: {
            DEFAULT: "#e2e8f0",
            dark: "oklch(0.269 0 0)",
            foreground: {
              DEFAULT: "oklch(0.205 0 0)",
              dark: "oklch(0.985 0 0)",
            },
          },
          border: {
            DEFAULT: "#e2e8f0",
            dark: "oklch(0.269 0 0)",
          },
          ring: {
            DEFAULT: "#2563eb",
            dark: "#3b82f6",
          },
        },
        chart: {
          1: {
            DEFAULT: "oklch(0.646 0.222 41.116)",
            dark: "oklch(0.488 0.243 264.376)",
          },
          2: {
            DEFAULT: "oklch(0.6 0.118 184.704)",
            dark: "oklch(0.696 0.17 162.48)",
          },
          3: {
            DEFAULT: "oklch(0.398 0.07 227.392)",
            dark: "oklch(0.769 0.188 70.08)",
          },
          4: {
            DEFAULT: "oklch(0.828 0.189 84.429)",
            dark: "oklch(0.627 0.265 303.9)",
          },
          5: {
            DEFAULT: "oklch(0.769 0.188 70.08)",
            dark: "oklch(0.645 0.246 16.439)",
          },
        },
      },
      borderRadius: {
        DEFAULT: "0.625rem",
      },
    },
  },
  darkMode: "class",
  plugins: [heroui()],
};

module.exports = config;
