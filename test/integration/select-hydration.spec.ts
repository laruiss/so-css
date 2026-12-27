/**
 * Server rendering and hydration of SoSelect, with the built package: it is
 * compiled for the client, unlike components compiled for the server.
 */
import type { Browser, Page } from 'playwright'
import type { ViteDevServer } from 'vite'
import { resolve } from 'node:path'
import { renderToString } from '@vue/server-renderer'
import * as playwright from 'playwright'
import { createServer } from 'vite'
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp } from 'vue'

const root = resolve(import.meta.dirname, '../fixtures/select-app')

let vite: ViteDevServer
let url: string

beforeAll(async () => {
  vite = await createServer({
    root,
    configFile: false,
    logLevel: 'silent',
    appType: 'custom',
    cacheDir: resolve(import.meta.dirname, '../.tmp/select-app'),
    server: { port: 0 },
    resolve: {
      alias: {
        '@so-css/vue': resolve(import.meta.dirname, '../../packages/vue/dist/index.js'),
      },
      dedupe: ['vue'],
    },
  })
  const { default: App } = await vite.ssrLoadModule('/App.ts')
  const html = await renderToString(createSSRApp(App))
  vite.middlewares.use((_, response) => {
    response.setHeader('content-type', 'text/html')
    response.end(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Select</title><div id="app">${html}</div><script type="module" src="/main.ts"></script></html>`)
  })
  await vite.listen()
  url = vite.resolvedUrls!.local[0]!
})

afterAll(() => vite?.close())

describe.each(['chromium', 'firefox', 'webkit'] as const)('soSelect in %s', (engine) => {
  let browser: Browser
  let page: Page
  let messages: string[]

  const values = (): Promise<string[]> => page.locator('select').evaluateAll(fields => fields.map(field => (field as HTMLSelectElement).value))
  async function hydrate(): Promise<void> {
    // `void`: returning the Vue instance would make Playwright enumerate it, and Vue warn.
    await page.evaluate('void window.hydrate()')
  }

  beforeAll(async () => {
    browser = await playwright[engine].launch()
  })

  beforeEach(async () => {
    messages = []
    page = await browser.newPage()
    page.on('console', message => messages.push(message.text()))
    await page.goto(url)
    await page.waitForFunction('window.hydrate')
  })

  afterEach(() => page.close())

  afterAll(() => browser?.close())

  it('has the bound value in the server HTML, and keeps the fields as they were when hydrated', async () => {
    expect(await values()).toEqual(['aurora', '', 'aurora'])
    await hydrate()
    expect(await values()).toEqual(['aurora', '', 'aurora'])
    expect(messages.filter(message => /hydration .*mismatch|\[Vue warn\]/i.test(message))).toEqual([])
    await page.selectOption('#bound', 'halo')
    expect(await page.locator('output').first().textContent()).toBe('halo')
  })

  it('keeps a choice made before hydration in the unbound field, or with the documented solution', async () => {
    await page.selectOption('#bound', 'halo')
    await page.selectOption('#unbound', 'halo')
    await page.selectOption('#kept', 'halo')
    await hydrate()
    // Documented limit: the application's value wins in a bound field.
    await expect.poll(values).toEqual(['aurora', 'halo', 'halo'])
    expect(await page.locator('output').allTextContents()).toEqual(['aurora', 'halo'])
    expect(messages.filter(message => /hydration .*mismatch|\[Vue warn\]/i.test(message))).toEqual([])
    await page.getByRole('button', { name: 'Update' }).click()
    await page.getByText('Updated 1 times').waitFor()
    expect(await values()).toEqual(['aurora', 'halo', 'halo'])
  })
})
