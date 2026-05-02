/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        "dark-grey": "#0a0a0a",
        "secondary-grey": "#111111",
        "border-grey": "rgba(255,255,255,0.15)",
        "glass-bg": "rgba(255,255,255,0.06)",
        "text-primary": "#ffffff",
        "text-secondary": "#cfcfcf",
        "accent-silver": "#e5e7eb",
      },
      backgroundImage: {
        'silver-gradient': 'linear-gradient(135deg, #8a8a8a, #ffffff, #8a8a8a)',
        'hero-radial': 'radial-gradient(circle at center, #111111 0%, #000000 100%)',
      },
      fontFamily: {
        'editorial': ['"Playfair Display"', 'serif'],
        'modern': ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 10px 40px rgba(255, 255, 255, 0.08)',
        'premium-hover': '0 15px 50px rgba(255, 255, 255, 0.12)',
        'silver-glow': '0 0 30px rgba(255, 255, 255, 0.1)',
      }
    },
  },
  plugins: [],
}
