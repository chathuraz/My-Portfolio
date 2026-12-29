import type { Config } from 'tailwindcss'

// Only Tailwind's base reset is used. Styles live in src/app/globals.css.
const config: Config = { content: ['./src/**/*.{ts,tsx}'], theme: {}, plugins: [] }
export default config
