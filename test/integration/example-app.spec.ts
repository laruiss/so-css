/**
 * Integration checks on the example app (examples/vue-app), which consumes
 * the packages the way users do: through soCssResolver, with no manual import.
 */
import type { Browser, Page } from 'playwright'
import type { PreviewServer } from 'vite'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { renderToString } from '@vue/server-renderer'
import { chromium } from 'playwright'
import { build, createServer, preview } from 'vite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createSSRApp } from 'vue'

const root = resolve(import.meta.dirname, '../../examples/vue-app')
const dist = join(root, 'dist')

let server: PreviewServer
let browser: Browser
let url: string

function cssOf(dir: string): string {
  return readdirSync(join(dir, 'assets')).filter(f => f.endsWith('.css')).map(f => readFileSync(join(dir, 'assets', f), 'utf8')).join('\n')
}

/** Distinct so-css components a stylesheet targets. */
function components(css: string): string[] {
  return [
    ...new Set([
      ...css.matchAll(/\.(so-[a-z-]+)(?:__[a-z-]+)?(?![\w-])/g),
    ].map(([, id]) => id!)),
  ].sort()
}

/** Server-renders App.vue with the same plugins (resolver included) as the client build. */
async function serverRender(): Promise<string> {
  const vite = await createServer({
    root,
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom',
  })
  try {
    const { default: App } = await vite.ssrLoadModule('/src/App.vue')
    return await renderToString(createSSRApp(App))
  }
  finally {
    await vite.close()
  }
}

beforeAll(async () => {
  await build({ root, logLevel: 'silent' })
  const css = readdirSync(join(dist, 'assets')).find(f => f.endsWith('.css'))
  // Static, script-free page: server-rendered markup plus the client build's CSS.
  writeFileSync(join(dist, 'ssr.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="stylesheet" href="/assets/${css}"><style>body{margin:0;font:10px/10px monospace}.toc{position:fixed;top:0;right:0;width:150px}main{width:600px}.section{min-height:1200px}.hero{isolation:isolate;padding:1rem;background:black}.line{margin:0}.so-shape-wrap__visual{width:200px;max-width:none}</style></head><body>${await serverRender()}</body></html>`)
  server = await preview({
    root,
    logLevel: 'silent',
    preview: { port: 0 },
  })
  url = server.resolvedUrls!.local[0]!
  browser = await chromium.launch()
}, 120_000)

afterAll(async () => {
  await browser?.close()
  await new Promise<void>(done => server?.httpServer.close(() => done()))
})

describe('bundle', () => {
  it('only contains the CSS of the components used', async () => {
    expect(components(cssOf(dist))).toEqual([
      'so-dialog',
      'so-readable-text',
      'so-shape-wrap',
      'so-toc',
    ])
    const onlyTocDist = join(root, 'dist-only-toc')
    await build({
      root,
      logLevel: 'silent',
      build: {
        outDir: onlyTocDist,
        rolldownOptions: {
          input: join(root, 'only-toc.html'),
        },
      },
    })
    const css = cssOf(onlyTocDist)
    expect(components(css)).toEqual(['so-toc'])
    expect(css).toContain('--so-seed')
  }, 60_000)

  it('keeps modern CSS as written', () => {
    const css = cssOf(dist)
    expect(css).toContain('light-dark(')
    expect(css).not.toContain('--lightningcss-')
  })
})

/** Behaviors shared by the client app and the server-rendered, script-free page. */
async function checkBehaviors(page: Page): Promise<void> {
  // ReadableText: contrast mode picks light text on navy.
  const color = await page.locator('.so-readable-text[data-mode="contrast"]').evaluate(el => getComputedStyle(el).color)
  expect(color).toMatch(/rgb\(255, 255, 255\)|color\(srgb 1 1 1\)/)

  // Dialog: opens from its declarative control, closes on Escape.
  await page.getByRole('button', { name: 'Delete file' }).click()
  await expect.poll(() => page.locator('dialog.so-dialog').evaluate(el => (el as HTMLDialogElement).open)).toBe(true)
  await page.keyboard.press('Escape')
  await expect.poll(() => page.locator('dialog.so-dialog').evaluate(el => (el as HTMLDialogElement).open)).toBe(false)

  // Toc: the entry of the section in view is current.
  await page.locator('#shape').scrollIntoViewIfNeeded()
  await expect.poll(() => page.locator('.so-toc__link[href="#shape"]').evaluate(el => el.matches(':target-current'))).toBe(true)

  // ShapeWrap: lines start closer to the image next to its transparent corner.
  const starts = await page.locator('.so-shape-wrap .line').evaluateAll(lines => lines.map((line) => {
    const range = document.createRange()
    range.selectNodeContents(line)
    return range.getBoundingClientRect().left
  }))
  expect(starts[0]!).toBeLessThan(starts[10]! - 50)
}

describe('example app', () => {
  it('renders all four components and they behave as documented', async () => {
    const page = await browser.newPage()
    await page.goto(url)
    await page.locator('.so-shape-wrap img').evaluate(img => (img as HTMLImageElement).decode())
    await checkBehaviors(page)
    await page.close()
  }, 30_000)

  it('behaves the same when server-rendered and viewed with JavaScript disabled', async () => {
    const context = await browser.newContext({ javaScriptEnabled: false })
    const page = await context.newPage()
    await page.goto(new URL('/ssr.html', url).href)
    expect(await page.locator('script').count()).toBe(0)
    await page.waitForLoadState('load')
    await checkBehaviors(page)
    await context.close()
  }, 30_000)
})
