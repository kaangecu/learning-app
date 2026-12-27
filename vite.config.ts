import react from '@vitejs/plugin-react'
import { defineConfig, runnerImport, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { divide } from './src/files.ts'

/** Writes each lesson from the `content` folder to a small file of its own, next to the app. */
const lessonFiles = (): Plugin => ({
  name: 'lesson-files',
  apply: 'build',
  async generateBundle() {
    const { module: content } = await runnerImport<typeof import('./content')>('./content/index.ts')
    for (const [name, data] of Object.entries(divide(content))) this.emitFile({ type: 'asset', fileName: `lessons/${name}`, source: JSON.stringify(data) })
  },
})

// `vite build --mode single` makes one HTML file for quick reviews, without offline install.
export default defineConfig(({ mode }) =>
  mode === 'single'
    ? { plugins: [react(), viteSingleFile()], build: { outDir: 'dist-single' }, publicDir: false }
    : {
        plugins: [
          react(),
          lessonFiles(),
          VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['icon.svg', 'robots.txt'],
            workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2,json}'] },
            manifest: {
              name: 'Dusk School',
              short_name: 'Dusk School',
              description: 'Short lessons and questions on topics you choose.',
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
