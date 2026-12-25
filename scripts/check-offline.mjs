// Run after `npm run build`. Fails when a built file is missing from the offline copy,
// or when lessons ended up in the app's code and not in files of their own.
import { readFileSync, readdirSync } from 'node:fs'

const sw = readFileSync('dist/sw.js', 'utf8')
const saved = new Set([...sw.matchAll(/["']?url["']?:\s*["']([^"']+)["']/g)].map((m) => m[1]))
// The service worker itself, hosting rules, and .woff copies that only old browsers ask for.
const skip = /^(sw\.js|workbox-.*\.js|_headers|_redirects)$|\.(woff|map)$/

const files = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => `${f.parentPath}/${f.name}`.replaceAll('\\', '/').replace(/^dist\//, ''))
const missing = files.filter((f) => !skip.test(f) && !saved.has(f))

if (!saved.has('index.html') || missing.length) {
  console.error('These files would not load offline:', missing.length ? missing : ['index.html'])
  console.error('Add their type to globPatterns in vite.config.ts, or check the size limit there.')
  process.exit(1)
}

const { order } = JSON.parse(readFileSync('dist/lessons/index.json', 'utf8'))
const code = files.filter((f) => f.endsWith('.js')).map((f) => readFileSync(`dist/${f}`, 'utf8')).join('')
const inside = order.filter((id) => code.includes(JSON.parse(readFileSync(`dist/lessons/lesson-${id}.json`, 'utf8')).lesson.title))
if (inside.length) {
  console.error('These lessons are inside the app code:', inside)
  console.error('Import content from src/content.ts, and only types from the content folder.')
  process.exit(1)
}
console.log(`Offline copy is complete: ${saved.size} files.`)
