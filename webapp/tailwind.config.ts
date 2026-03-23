import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#F86600',
        secondary: '#0A3847',
        background: '#FAFAF8',
        card: '#FFFFFF',
        text: '#1A1A1A',
        muted: '#6B7280',
        spicy: '#EF4444',
        success: '#22C55E',
      },
      backgroundImage: {
        'gradient-orange-teal': 'linear-gradient(135deg, #F86600 0%, #0A3847 100%)',
      },
    },
  },
  plugins: [],
}
export default config
