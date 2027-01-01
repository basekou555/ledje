import { rmSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// public/essais/ : animations à faire choisir par Basekou, visibles sur le site
// d'essai seulement. Jamais sur ledje.fr, même si la PR est fusionnée.
const sansEssais: Plugin = {
  name: 'sans-essais-en-production',
  closeBundle() {
    if (process.env.VERCEL_ENV === 'production') rmSync('dist/essais', { recursive: true, force: true })
  },
}

export default defineConfig({
  plugins: [react(), sansEssais],
})
