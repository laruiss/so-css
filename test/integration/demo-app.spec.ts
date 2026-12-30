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
import { toComponentId } from '../../packages/vue/src/meta/resolver.ts'

const root = resolve(import.meta.dirname, '../../examples/demo')
const dist = resolve(root, 'dist')

/** Id of every component of the library, from its stylesheets. */
const components = readdirSync(resolve(root, '../../packages/core/src/styles/components')).map(file => file.replace(/\.css$/, '')).sort()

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
    expect(components.length).toBeGreaterThan(0)
    for (const id of components)
      expect(await page.locator(`.${id}`).count(), id).toBeGreaterThan(0)
  })

  it('links every entry of the table of contents to a section', async () => {
    const links = await page.locator('.so-toc__link').all()
    expect(links.length).toBeGreaterThan(0)
    for (const link of links)
      expect(await page.locator((await link.getAttribute('href'))!).count()).toBe(1)
  })

  it('links each component of the final list to a place that uses it', async () => {
    const listed = await page.locator('.components dt').allTextContents()
    expect(listed.map(name => toComponentId(name.trim())).sort()).toEqual(components)
    const entries = await page.locator('.components dd').all()
    expect(entries.length).toBe(listed.length)
    for (const entry of entries) {
      const links = await entry.locator('a[href^="#"]').all()
      expect(links.length).toBeGreaterThan(0)
      for (const link of links)
        expect(await page.locator((await link.getAttribute('href'))!).count()).toBe(1)
    }
  })

  it('links to the documentation and the repository', async () => {
    const nav = page.getByRole('navigation', { name: 'Project' })
    expect(await nav.getByRole('link', { name: 'Docs' }).getAttribute('href')).toBe('https://so-css.netlify.app/')
    expect(await nav.getByRole('link', { name: 'so-css on GitHub' }).getAttribute('href')).toBe('https://github.com/laruiss/so-css')
  })

  it('keeps its header visible, without covering the targets of links', async () => {
    const bar = page.getByRole('banner')
    const docs = bar.getByRole('link', { name: 'Docs' })
    for (const name of ['Common questions', 'A month of phases']) {
      await page.locator('.so-toc').getByRole('link', { name }).click()
      const heading = page.getByRole('heading', { name })
      await expect.poll(async () => (await heading.boundingBox())!.y).toBeLessThan(200)
      const { y, height } = (await bar.boundingBox())!
      expect(y).toBe(0)
      expect((await heading.boundingBox())!.y).toBeGreaterThanOrEqual(height)
      expect(await docs.isVisible()).toBe(true)
    }
  })

  it('opens and closes a landmark dialog', async () => {
    const dialog = page.getByRole('dialog', { name: 'Tycho' })
    await page.getByRole('button', { name: 'Tycho' }).click()
    await expect.poll(() => dialog.isVisible()).toBe(true)
    await dialog.getByRole('button', { name: 'Done' }).click()
    await expect.poll(() => dialog.isVisible()).toBe(false)
  })

  it('shows the size of a landmark in a tooltip, and in its dialog', async () => {
    const button = page.getByRole('button', { name: 'Copernicus' })
    const tooltip = page.locator('#copernicus-size')
    await button.hover()
    await expect.poll(() => tooltip.isVisible()).toBe(true)
    const size = (await tooltip.textContent())!.trim()
    await button.click()
    const dialog = page.getByRole('dialog', { name: 'Copernicus' })
    await expect.poll(() => dialog.isVisible()).toBe(true)
    expect(await dialog.textContent()).toContain(size)
    await dialog.getByRole('button', { name: 'Done' }).click()
    await expect.poll(() => dialog.isVisible()).toBe(false)
  })

  it('slides the phases with generated controls', async () => {
    const phases = page.locator('#phase-carousel')
    await phases.scrollIntoViewIfNeeded()
    const session = await page.context().newCDPSession(page)
    const { nodes } = await session.send('Accessibility.getFullAXTree')
    const names = nodes.filter(node => !node.ignored).map(node => `${node.role?.value}: ${node.name?.value}`)
    expect(names).toEqual(expect.arrayContaining(['button: Previous phase', 'button: Next phase', 'link: Full moon']))

    const url = page.url()
    const { x, y, width, height } = (await phases.boundingBox())!
    const filledDots = () => page.locator('#phase-carousel .so-carousel__slide').evaluateAll(slides => slides.flatMap((slide, index) =>
      getComputedStyle(slide, '::scroll-marker').backgroundColor === 'rgba(0, 0, 0, 0)'
        ? []
        : [index + 1]))
    /** Distance between the middle of a phase and the middle of the carousel. */
    const offset = (name: string) => phases.locator(`[data-label="${name}"]`).evaluate((slide) => {
      const box = slide.getBoundingClientRect()
      const area = slide.parentElement!.getBoundingClientRect()
      return Math.round(Math.abs(box.left + box.width / 2 - area.left - area.width / 2))
    })
    /** Phases displayed at full size. */
    const large = () => phases.locator('.so-carousel__slide').evaluateAll(slides => slides.flatMap((slide, index) =>
      slide.getBoundingClientRect().width / (slide as HTMLElement).offsetWidth > 0.99
        ? [index + 1]
        : []))
    await expect.poll(filledDots).toEqual([1])
    await expect.poll(large).toEqual([1])
    expect(await offset('New moon')).toBeLessThan(2)
    // The controls are not elements: click where they are.
    await page.mouse.click(x + width - 22, y + height - 22)
    await expect.poll(filledDots).toEqual([2])
    await expect.poll(large).toEqual([2])
    await expect.poll(() => offset('Waxing crescent')).toBeLessThan(2)
    // Fifth of eight dots of 24px, centered.
    await page.mouse.click(x + width / 2 + 12, y + height - 22)
    await expect.poll(() => phases.getByText('Full moon').isVisible()).toBe(true)
    await expect.poll(filledDots).toEqual([5])
    await expect.poll(() => offset('Full moon')).toBeLessThan(2)
    expect(page.url()).toBe(url)
  })

  it('explains the changes of its header in a tooltip', async () => {
    await page.getByRole('banner').getByRole('link', { name: 'The Moon' }).hover()
    const tooltip = page.locator('#masthead-hint')
    await expect.poll(() => tooltip.isVisible()).toBe(true)
    expect((await tooltip.boundingBox())!.y).toBeGreaterThan(70)
    await page.mouse.move(0, 400)
    await expect.poll(() => tooltip.isVisible()).toBe(false)
  })

  it('opens a question', async () => {
    const answer = page.locator('.so-accordion__body').first()
    expect(await answer.isVisible()).toBe(false)
    await page.locator('.so-accordion__header').first().click()
    await expect.poll(() => answer.isVisible()).toBe(true)
  })

  it('validates the phase observed without sending it anywhere', async () => {
    const requests: string[] = []
    page.on('request', request => requests.push(request.url()))
    const field = page.getByRole('combobox', { name: 'Which phase was it?' })
    const error = page.locator('.so-select__error')
    expect(await page.getByText('Your choice stays on this page.').isVisible()).toBe(true)
    expect(await error.isVisible()).toBe(false)
    // Type the first letters of an option, as scripted choices are not interactions.
    await field.focus()
    await page.keyboard.type('full')
    expect(await field.inputValue()).toBe('full-moon')
    // Browsers start a new search after a pause.
    await page.waitForTimeout(1200)
    await page.keyboard.type('choose')
    expect(await field.inputValue()).toBe('')
    await page.keyboard.press('Tab')
    await expect.poll(() => error.isVisible()).toBe(true)
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.type('waxing g')
    expect(await field.inputValue()).toBe('waxing-gibbous')
    await expect.poll(() => error.isVisible()).toBe(false)
    expect(requests).toEqual([])
    expect(page.url()).not.toContain('waxing')
  })

  it('validates the observation without sending it anywhere', async () => {
    const requests: string[] = []
    page.on('request', request => requests.push(request.url()))
    const field = page.getByRole('textbox', { name: 'What did you see?' })
    const error = page.locator('.so-textarea__error')
    expect(await page.getByText('Your note stays on this page.').isVisible()).toBe(true)
    await field.pressSequentially('A halo')
    await field.press('Tab')
    await expect.poll(() => error.isVisible()).toBe(true)
    await field.pressSequentially(' around the Moon')
    await field.press('Enter')
    await field.press('Tab')
    await expect.poll(() => error.isVisible()).toBe(false)
    expect(requests).toEqual([])
    expect(page.url()).not.toContain('halo')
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
