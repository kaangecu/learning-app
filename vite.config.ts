import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `vite build --mode single` makes one HTML file for quick reviews, without offline install.
export default defineConfig(({ mode }) =>
  mode === 'single'
    ? { plugins: [react(), viteSingleFile()], build: { outDir: 'dist-single' }, publicDir: false }
    : {
        plugins: [
          react(),
          VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['icon.svg', 'robots.txt'],
            workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'] },
            manifest: {
              name: 'Dusk School',
              short_name: 'Dusk School',
              description: 'Short lessons and checks for developers.',
              display: 'standalone',
              orientation: 'portrait',
              start_url: '/',
              background_color: '#f79a7c',
              theme_color: '#f79a7c',
              icons: [
                { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
                { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
                { src: 'icon-mask.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
              ],
            },
          }),
        ],
      },
)
