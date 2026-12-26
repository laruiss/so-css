/**
 * Checks on the demo app (examples/demo) as it is published: static files,
 * with JavaScript disabled in the browser.
 */
import type { Browser, Page } from 'playwright'
import type { PreviewServer } from 'vite'
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright'
import { preview } from 'vite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

const root = resolve(import.meta.dirname, '../../examples/demo')
const dist = resolve(root, 'dist')

let server: PreviewServer
let browser: Browser
let page: Page

beforeAll(async () => {
  execFileSync('node', ['scripts/build.ts'], { cwd: root, stdio: 'pipe' })
  server = await preview({
    root,
    logLevel: 'silent',
    preview: { port: 0 },
  })
  browser = await chromium.launch()
  page = await browser.newPage({
    javaScriptEnabled: false,
    reducedMotion: 'reduce',
    viewport: { width: 1280, height: 800 },
  })
  await page.goto(server.resolvedUrls!.local[0]!)
})

afterAll(async () => {
  await browser?.close()
  await server?.close()
})

describe('demo app', () => {
  it('ships no script', () => {
    expect(readFileSync(resolve(dist, 'index.html'), 'utf8')).not.toContain('<script')
    expect(readdirSync(dist, { recursive: true }).filter(file => String(file).endsWith('.js'))).toEqual([])
  })

  it('uses every component', async () => {
    for (const name of [
      'readable-text',
      'toc',
      'shape-wrap',
      'dialog',
    ])
      expect(await page.locator(`.so-${name}`).count(), name).toBeGreaterThan(0)
  })

  it('links every entry of the table of contents to a section', async () => {
    const links = await page.locator('.so-toc__link').all()
    expect(links.length).toBeGreaterThan(0)
    for (const link of links)
      expect(await page.locator((await link.getAttribute('href'))!).count()).toBe(1)
  })

  it('links to the documentation and the repository', async () => {
    const nav = page.getByRole('navigation', { name: 'Project' })
    expect(await nav.getByRole('link', { name: 'Docs' }).getAttribute('href')).toBe('https://so-css.netlify.app/')
    expect(await nav.getByRole('link', { name: 'so-css on GitHub' }).getAttribute('href')).toBe('https://github.com/laruiss/so-css')
  })

  it('opens and closes a landmark dialog', async () => {
    const dialog = page.getByRole('dialog', { name: 'Tycho' })
    await page.getByRole('button', { name: 'Tycho' }).click()
    await expect.poll(() => dialog.isVisible()).toBe(true)
    await dialog.getByRole('button', { name: 'Done' }).click()
    await expect.poll(() => dialog.isVisible()).toBe(false)
  })

  it('changes the accent and the color scheme', async () => {
    const button = page.getByRole('button', { name: 'Tycho' })
    const color = (): Promise<string> => button.evaluate(el => getComputedStyle(el).backgroundColor)
    const initial = await color()
    await page.getByRole('radio', { name: 'Harvest' }).check()
    const harvest = await color()
    expect(harvest).not.toBe(initial)
    await page.getByRole('radio', { name: 'Dark' }).check()
    expect(await color()).not.toBe(harvest)
  })
})
