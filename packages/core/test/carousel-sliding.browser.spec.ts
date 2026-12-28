/**
 * Sliding works in every engine, unlike the generated controls: this file is
 * not named after the component, or engines without controls would skip it.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { commands, server, userEvent } from 'vitest/browser'
import { cleanup, computed, injectCss, mount } from '../../../test/css-fixtures.ts'
import carousel from '../contracts/so-carousel/default.html?raw'
import component from '../src/styles/components/so-carousel.css?raw'
import tokens from '../src/styles/tokens.css?raw'

const page = `
body { margin: 0 }
.so-carousel { width: 300px; --so-carousel-gap: 20px }
.so-carousel__slide { height: 100px; background: silver }
`

const hasControls = CSS.supports('selector(::scroll-button(*))')

const list = (): HTMLElement => document.querySelector('.so-carousel__slides')!
function slides(): HTMLElement[] {
  return [
    ...document.querySelectorAll<HTMLElement>('.so-carousel__slide'),
  ]
}

/** Index of the slide aligned with the start of the list, or -1 between slides. */
function current(): number {
  const { left, right } = list().getBoundingClientRect()
  // Slides stop after the shadow, except the first one, which has none before it.
  const padding = Number.parseFloat(getComputedStyle(list()).scrollPaddingInlineStart) || 0
  const start = list().scrollLeft === 0
    ? 0
    : padding
  const rtl = getComputedStyle(list()).direction === 'rtl'
  return slides().findIndex((slide) => {
    const box = slide.getBoundingClientRect()
    return Math.abs(rtl
      ? right - box.right - start
      : box.left - left - start) < 2
  })
}

beforeEach(async () => {
  await commands.emulateReducedMotion('reduce')
  injectCss(tokens)
  injectCss(component)
  injectCss(page)
})

afterEach(() => {
  cleanup()
  window.scrollTo(0, 0)
})

describe('sliding', () => {
  it('stops on each slide', async () => {
    mount(carousel)
    expect(computed('.so-carousel__slides', 'scroll-snap-type')).toBe('x mandatory')
    list().scrollTo(slides()[1]!.offsetLeft - slides()[0]!.offsetLeft + 60, 0)
    await expect.poll(current).toBe(1)
  })

  it('follows the arrow keys', async () => {
    mount(carousel)
    list().focus()
    // WebKit on Linux sometimes ignored a key pressed right after the mount: let the list be painted.
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    await userEvent.keyboard('{ArrowRight}')
    await expect.poll(current).toBe(1)
    await userEvent.keyboard('{ArrowLeft}')
    await expect.poll(current).toBe(0)
  })

  it('shows the slide that receives focus', async () => {
    mount(carousel)
    slides()[2]!.querySelector('a')!.focus()
    await expect.poll(() => {
      const box = slides()[2]!.querySelector('a')!.getBoundingClientRect()
      const area = list().getBoundingClientRect()
      return box.left >= area.left - 1 && box.right <= area.right + 1
    }).toBe(true)
  })

  it('is animated unless the user prefers reduced motion', async () => {
    mount(carousel)
    expect(computed('.so-carousel__slides', 'scroll-behavior')).toBe('auto')
    await commands.emulateReducedMotion('no-preference')
    expect(computed('.so-carousel__slides', 'scroll-behavior')).toBe('smooth')
  })
})

describe('slides', () => {
  it('take the width of the token', () => {
    document.documentElement.style.setProperty('--so-carousel-slide-size', '140px')
    mount(carousel)
    expect(slides()[0]!.offsetWidth).toBe(140)
  })

  it('are never wider than the carousel', () => {
    document.documentElement.style.setProperty('--so-carousel-slide-size', '900px')
    mount(carousel)
    // Without buttons, the edge of the next slide stays visible.
    expect(slides()[0]!.offsetWidth).toBe(hasControls ? 300 : 252)
  })

  it('keep their layout on a page with a CSS reset', () => {
    cleanup()
    injectCss('@layer base { * { margin: 0; padding: 0; border: 0 solid } ul { list-style: none } }')
    injectCss(tokens)
    injectCss(component)
    injectCss(page)
    mount(carousel)
    expect(computed('.so-carousel__slides', 'display')).toBe('flex')
    expect(slides()[1]!.offsetLeft).toBeGreaterThan(slides()[0]!.offsetLeft)
  })
})

it('has generated controls exactly in the engines declared for them', () => {
  expect(hasControls).toBe(server.browser === 'chromium')
})

describe.skipIf(hasControls)('without generated controls', () => {
  it('shows the edge of the next slide and a scrollbar', () => {
    mount(carousel)
    expect(slides()[1]!.getBoundingClientRect().left).toBeLessThan(list().getBoundingClientRect().right - 10)
    // The test build of Firefox hides every scrollbar, whatever the CSS.
    if (server.browser === 'webkit') {
      expect(computed('.so-carousel__slides', 'scrollbar-width')).toBe('auto')
    }
  })

  const shadows = (): string[] => ['::before', '::after'].map(side => getComputedStyle(list(), side).opacity)

  it('has a shadow on each side where slides are hidden', async () => {
    mount(carousel)
    await expect.poll(shadows).toEqual(['0', '1'])
    list().scrollTo(slides()[1]!.offsetLeft - slides()[0]!.offsetLeft, 0)
    await expect.poll(shadows).toEqual(['1', '1'])
    list().scrollTo(9999, 0)
    await expect.poll(shadows).toEqual(['1', '0'])
  })

  it('stops slides after the shadow, which does not cover them', async () => {
    mount(carousel)
    slides()[1]!.scrollIntoView({ block: 'nearest', inline: 'start' })
    await expect.poll(shadows).toEqual(['1', '1'])
    expect(slides()[1]!.getBoundingClientRect().left - list().getBoundingClientRect().left).toBeCloseTo(16, 0)
  })

  it('has no shadow when every slide fits', async () => {
    document.documentElement.style.setProperty('--so-carousel-slide-size', '50px')
    mount(carousel)
    await expect.poll(shadows).toEqual(['0', '0'])
  })

  it('lets clicks through the shadows', () => {
    mount(carousel)
    const { right, top } = list().getBoundingClientRect()
    expect(list().contains(document.elementFromPoint(right - 3, top + 20))).toBe(true)
  })
})

describe.runIf(hasControls)('with generated controls', () => {
  it('has no shadow', () => {
    mount(carousel)
    expect(getComputedStyle(list(), '::after').content).toBe('none')
  })
})
