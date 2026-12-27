import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { commands, server } from 'vitest/browser'
import { cleanup, computed, injectCss, mount } from '../../../test/css-fixtures.ts'
import autoHide from '../contracts/so-sticky-header/auto-hide.html?raw'
import header from '../contracts/so-sticky-header/default.html?raw'
import component from '../src/styles/components/so-sticky-header.css?raw'
import toc from '../src/styles/components/so-toc.css?raw'
import tokens from '../src/styles/tokens.css?raw'

const content = '<p id="one" style="height: 600px">One</p><p id="two" style="height: 600px">Two</p><p style="height: 3000px">Three</p>'
const page = (markup: string, before = ''): string => `<div style="margin: 0">${before}${markup}${content}</div>`
const intro = '<div style="height: 300px">Intro</div>'

const bar = (): HTMLElement => document.querySelector('.so-sticky-header__bar')!
const top = (): number => Math.round(bar().getBoundingClientRect().top)
const isHidden = (): boolean => bar().getBoundingClientRect().bottom <= 0
const shadow = (): string => computed('.so-sticky-header__bar', 'box-shadow')

/** Two frames: scroll states are updated after layout. */
async function settle(): Promise<void> {
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

async function scrollTo(y: number): Promise<void> {
  window.scrollTo(0, y)
  await settle()
}

beforeEach(async () => {
  await commands.emulateReducedMotion('reduce')
  injectCss('body { margin: 0 } p { margin: 0 }')
  injectCss(tokens)
  injectCss(component)
  window.scrollTo(0, 0)
})

afterEach(cleanup)

describe('header', () => {
  it('stays at the top once reached', async () => {
    mount(page(header, intro))
    expect(top()).toBe(300)
    await scrollTo(100)
    expect(top()).toBe(200)
    await scrollTo(1000)
    expect(top()).toBe(0)
  })

  it('is opaque, with a border, and only takes clicks on its bar', () => {
    mount(page(header))
    expect(computed('.so-sticky-header__bar', 'background-color')).not.toMatch(/transparent|, 0\)|\/ 0/)
    expect(computed('.so-sticky-header__bar', 'border-bottom-width')).toBe('1px')
    expect(computed('.so-sticky-header', 'pointer-events')).toBe('none')
    expect(computed('.so-sticky-header__bar', 'pointer-events')).toBe('auto')
  })

  it('keeps its style on a page with a CSS reset', () => {
    cleanup()
    // As in Tailwind: a layer declared before those of so-css.
    injectCss('@layer base { * { margin: 0; padding: 0; border: 0 solid } }')
    injectCss(tokens)
    injectCss(component)
    mount(page(header))
    expect(computed('.so-sticky-header__bar', 'padding-left')).toBe('16px')
    expect(computed('.so-sticky-header__bar', 'border-bottom-width')).toBe('1px')
  })

  it('uses its background token', () => {
    document.documentElement.style.setProperty('--so-sticky-header-bg', 'rgb(1, 2, 3)')
    mount(page(header))
    expect(computed('.so-sticky-header__bar', 'background-color')).toBe('rgb(1, 2, 3)')
  })
})

describe('in-page links', () => {
  const targetTop = (): number => Math.round(document.querySelector('#two')!.getBoundingClientRect().top)

  it('stop below the header, whose height is a token', async () => {
    mount(page(header))
    document.querySelector('#two')!.scrollIntoView()
    expect(targetTop()).toBe(64)
    document.documentElement.style.setProperty('--so-sticky-header-height', '90px')
    document.querySelector('#two')!.scrollIntoView()
    expect(bar().getBoundingClientRect().height).toBe(90)
    expect(targetTop()).toBe(90)
  })

  it('leave pages without a sticky header alone', () => {
    mount(content)
    expect(getComputedStyle(document.documentElement).scrollPaddingTop).toBe('auto')
  })

  it.runIf(CSS.supports('scroll-target-group', 'auto'))('keep the section in view current in a table of contents', async () => {
    injectCss(toc)
    mount(page(header, '<nav class="so-toc" style="position: fixed"><ul class="so-toc__list"><li><a class="so-toc__link" href="#one">One</a></li><li><a class="so-toc__link" href="#two">Two</a></li></ul></nav>'))
    for (const id of ['two', 'one']) {
      document.getElementById(id)!.scrollIntoView()
      await expect.poll(() => document.querySelector('.so-toc__link:target-current')?.getAttribute('href')).toBe(`#${id}`)
    }
  })
})

const detectsStuck = CSS.supports('container-type', 'scroll-state')

it('detects scroll states exactly in the engines declared for them', () => {
  expect(detectsStuck).toBe(server.browser === 'chromium')
})

describe.runIf(detectsStuck)('raised look', () => {
  it('appears when the header sticks, and goes away when it is released', async () => {
    mount(page(header, intro))
    expect(shadow()).toBe('none')
    await scrollTo(290)
    expect(shadow()).toBe('none')
    await scrollTo(310)
    await expect.poll(shadow).not.toBe('none')
    await scrollTo(100)
    await expect.poll(shadow).toBe('none')
  })

  it('is lighter than the page in the dark scheme', async () => {
    mount(page(header))
    await scrollTo(310)
    await expect.poll(shadow).toContain('rgba(0, 0, 0, 0.15)')
    document.documentElement.style.setProperty('color-scheme', 'dark')
    expect(shadow()).toMatch(/oklch\(0\.55 /)
  })

  it('comes with a lighter background on a dark page', async () => {
    document.documentElement.style.setProperty('color-scheme', 'dark')
    mount(page(header, intro))
    const background = (): string => computed('.so-sticky-header__bar', 'background-color')
    const released = background()
    await scrollTo(310)
    await expect.poll(background).not.toBe(released)
    const lightness = (color: string): number => Number(/oklch\(([\d.]+)/.exec(color)![1])
    expect(lightness(background())).toBeGreaterThan(lightness(released) + 0.04)
  })

  it('keeps a custom background, unless the stuck one is set too', async () => {
    document.documentElement.style.setProperty('--so-sticky-header-bg', 'rgb(1, 2, 3)')
    mount(page(header, intro))
    await scrollTo(310)
    await expect.poll(shadow).not.toBe('none')
    expect(computed('.so-sticky-header__bar', 'background-color')).toBe('rgb(1, 2, 3)')
    document.documentElement.style.setProperty('--so-sticky-header-stuck-bg', 'rgb(4, 5, 6)')
    expect(computed('.so-sticky-header__bar', 'background-color')).toBe('rgb(4, 5, 6)')
  })

  it('is animated unless the user prefers reduced motion', async () => {
    mount(page(header))
    expect(computed('.so-sticky-header__bar', 'transition-duration')).toBe('0s')
    await commands.emulateReducedMotion('no-preference')
    expect(computed('.so-sticky-header__bar', 'transition-duration')).toBe('0.2s, 0.2s, 0.2s')
  })
})

// Scripted scrolling does not change the scrolling direction the browser reports: use the wheel.
describe('hiding while scrolling down', () => {
  it.runIf(detectsStuck)('hides the header on the way down, and shows it on the way up', async () => {
    mount(page(autoHide))
    await commands.mouseWheel(600)
    await expect.poll(isHidden).toBe(true)
    // The content is reachable where the header was.
    expect(document.elementFromPoint(100, 30)!.closest('.so-sticky-header')).toBeNull()
    await commands.mouseWheel(-50)
    await expect.poll(top).toBe(0)
    expect(window.scrollY).toBeGreaterThan(400)
  })

  it.runIf(detectsStuck).each([
    {
      scheme: 'light',
      released: 0.99,
      down: 0.9,
      up: 0.94,
    },
    {
      scheme: 'dark',
      released: 0.18,
      down: 0.23,
      up: 0.28,
    },
  ])('has a distinct background when released, on the way down and on the way up ($scheme)', async ({ scheme, released, down, up }) => {
    const lightness = (): number => Number(/oklch\(([\d.]+)/.exec(computed('.so-sticky-header__bar', 'background-color'))![1])
    document.documentElement.style.setProperty('color-scheme', scheme)
    mount(page(header))
    expect(lightness()).toBe(released)
    await commands.mouseWheel(600)
    await expect.poll(lightness).toBe(down)
    await commands.mouseWheel(-50)
    await expect.poll(lightness).toBe(up)
    await commands.mouseWheel(-600)
    await expect.poll(lightness).toBe(released)
  })

  it.runIf(detectsStuck)('keeps a custom background on the way up, unless that one is set too', async () => {
    const background = (): string => computed('.so-sticky-header__bar', 'background-color')
    document.documentElement.style.setProperty('--so-sticky-header-bg', 'rgb(1, 2, 3)')
    mount(page(header))
    await commands.mouseWheel(600)
    await expect.poll(() => window.scrollY).toBe(600)
    document.documentElement.style.setProperty('--so-sticky-header-up-bg', 'rgb(4, 5, 6)')
    await settle()
    expect(background()).toBe('rgb(1, 2, 3)')
    await commands.mouseWheel(-50)
    await expect.poll(background).toBe('rgb(4, 5, 6)')
    document.documentElement.style.removeProperty('--so-sticky-header-up-bg')
    expect(background()).toBe('rgb(1, 2, 3)')
  })

  it.runIf(detectsStuck)('waits for the header to stick', async () => {
    mount(page(autoHide, intro))
    await commands.mouseWheel(150)
    await expect.poll(() => window.scrollY).toBe(150)
    await settle()
    expect(top()).toBe(150)
    await commands.mouseWheel(500)
    await expect.poll(isHidden).toBe(true)
  })

  it.runIf(detectsStuck)('shows the header while focus is inside', async () => {
    mount(page(autoHide))
    await commands.mouseWheel(600)
    await expect.poll(isHidden).toBe(true)
    const link = document.querySelector<HTMLElement>('.so-sticky-header a')!
    link.focus({ preventScroll: true })
    await expect.poll(top).toBe(0)
    link.blur()
    await expect.poll(isHidden).toBe(true)
  })

  it.runIf(detectsStuck)('follows an inner scrolling area declared as the scroller', async () => {
    mount(`<div id="area" style="height: 300px; overflow: auto; container: so-scroller / scroll-state">${autoHide}${content}</div>`)
    await commands.mouseWheel(400)
    await expect.poll(() => document.querySelector('#area')!.scrollTop).toBe(400)
    await expect.poll(isHidden).toBe(true)
    await commands.mouseWheel(-50)
    await expect.poll(top).toBe(0)
  })

  it('leaves the header visible without the option', async () => {
    mount(page(header))
    await commands.mouseWheel(600)
    await expect.poll(() => window.scrollY).toBe(600)
    await settle()
    expect(top()).toBe(0)
  })

  it.skipIf(detectsStuck)('leaves the header visible where the direction is unknown', async () => {
    mount(page(autoHide))
    await commands.mouseWheel(600)
    await expect.poll(() => window.scrollY).toBe(600)
    await settle()
    expect(top()).toBe(0)
  })
})
