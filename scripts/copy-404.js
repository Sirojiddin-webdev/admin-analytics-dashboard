// Copies dist/index.html to dist/404.html so GitHub Pages serves the SPA
// entry point for any unknown route (deep links / refreshes on client-side
// routes won't 404). Cross-platform (Windows/macOS/Linux) via Node's fs.
import { copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distDir = join(__dirname, '..', 'dist')
const src = join(distDir, 'index.html')
const dest = join(distDir, '404.html')

copyFileSync(src, dest)
console.log('Copied dist/index.html -> dist/404.html (SPA fallback for GitHub Pages)')
