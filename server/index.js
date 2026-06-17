// Minimal Express server that serves the built SPA from dist/.
// Run `npm run build` first, then `npm start`.
import express from 'express'
import compression from 'compression'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { existsSync } from 'node:fs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distDir = join(__dirname, '..', 'dist')
const port = process.env.PORT || 3000

const app = express()
app.use(compression())

if (!existsSync(distDir)) {
  console.error('dist/ not found. Run `npm run build` before starting the server.')
  process.exit(1)
}

// Cache hashed assets aggressively; never cache the HTML shell.
app.use(
  express.static(distDir, {
    setHeaders(res, path) {
      if (path.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache')
      } else if (path.includes(`${join('', 'assets')}`)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
      }
    },
  }),
)

// Simple health check.
app.get('/healthz', (_req, res) => res.json({ ok: true }))

// SPA fallback — send index.html for any non-file route.
app.get('*', (_req, res) => {
  res.sendFile(join(distDir, 'index.html'))
})

app.listen(port, () => {
  console.log(`Chime running at http://localhost:${port}`)
})
