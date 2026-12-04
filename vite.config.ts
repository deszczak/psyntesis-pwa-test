import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // GitHub Pages serves this repo from a subpath; change if moving to a custom domain.
  base: '/psyntesis-pwa-test/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'Psychosynthesis Practice',
        short_name: 'Practice',
        description:
          'A daily psychosynthesis practice companion: guided sessions, progressive curriculum, private journal.',
        lang: 'en',
        start_url: '/psyntesis-pwa-test/',
        scope: '/psyntesis-pwa-test/',
        theme_color: '#292524',
        background_color: '#f6f3ec',
        display: 'standalone',
        icons: [
          {
            src: 'icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
})
