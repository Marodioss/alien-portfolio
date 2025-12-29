import type { Config } from "tailwindcss";

const config: Config = {
  
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        alien: {
          cyan: '#00ffff', 
        }
      },
      fontFamily: {
        mono: ['Courier New', 'Courier', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;