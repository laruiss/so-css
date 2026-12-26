/**
 * Builds the demo as static HTML and CSS. Vue only runs here, at build time:
 * the client script is removed, since so-css components need none.
 */
import { readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { build, createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')

await build({ root })

const vite = await createServer({
  root,
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false },
})
let app: string
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.vue')
  app = await renderToString(createSSRApp(App))
}
finally {
  await vite.close()
}

const page = resolve(dist, 'index.html')
const html = (await readFile(page, 'utf8'))
  .replace('<!--app-->', () => app)
  .replace(/\s*<script\b[^>]*><\/script>/g, '')
  .replace(/\s*<link rel="modulepreload"[^>]*>/g, '')

if (!html.includes('so-toc') || html.includes('<script'))
  throw new Error('The demo must be prerendered and free of scripts.')

await writeFile(page, html)
for (const file of await readdir(resolve(dist, 'assets'))) {
  if (file.endsWith('.js'))
    await rm(resolve(dist, 'assets', file))
}
