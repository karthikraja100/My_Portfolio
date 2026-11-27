import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Allow GROQ_API_KEY (without VITE_ prefix) as an alternative env var name
    // so Vercel deployments that use GROQ_API_KEY still work
    __GROQ_API_KEY__: JSON.stringify(process.env.GROQ_API_KEY ?? process.env.VITE_GROQ_API_KEY ?? ''),
  },
})
