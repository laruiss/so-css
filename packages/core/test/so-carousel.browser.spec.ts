import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { commands } from 'vitest/browser'
import { cleanup, injectCss, mount } from '../../../test/css-fixtures.ts'
import centered from '../contracts/so-carousel/centered.html?raw'
import carousel from '../contracts/so-carousel/default.html?raw'
import component from '../src/styles/components/so-carousel.css?raw'
import tokens from '../src/styles/tokens.css?raw'

const page = `
body { margin: 0 }
.so-carousel { width: 300px; --so-carousel-gap: 20px }
.so-carousel__slide { height: 100px; background: silver }
`

const list = (): HTMLElement => document.querySelector('.so-carousel__slides')!
function slides(): HTMLElement[] {
  return [
    ...document.querySelectorAll<HTMLElement>('.so-carousel__slide'),
  ]
}
const root = (): HTMLElement => document.querySelector('.so-carousel')!

/** Index of the slide aligned with the start of the list, or -1 between slides. */
function current(): number {
  const { left, right } = list().getBoundingClientRect()
  const rtl = getComputedStyle(list()).direction === 'rtl'
  return slides().findIndex((slide) => {
    const box = slide.getBoundingClientRect()
    return Math.abs(rtl
      ? box.right - right
      : box.left - left) < 2
  })
}

/** Clicks a generated control, which is not an element: by its place in the bottom row. */
async function clickAt(x: number): Promise<void> {
  const { left, bottom } = root().getBoundingClientRect()
  await commands.mouseClickAt(left + x, bottom - 22)
}
const clickStart = (): Promise<void> => clickAt(22)
const clickEnd = (): Promise<void> => clickAt(278)
/** Four dots of 24px centered in 300px. */
const clickDot = (index: number): Promise<void> => clickAt(150 + (index - 1.5) * 24)

/** The controls appear once the browser knows that the list can scroll. */
async function mountWithControls(html: string): Promise<void> {
  await commands.mouseClickAt(200, 400)
  mount(html)
  await expect.poll(() => root().offsetHeight).toBeGreaterThan(140)
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

const dotColor = (index: number): string => getComputedStyle(slides()[index]!, '::scroll-marker').backgroundColor
/** Indexes of the filled dots. */
const filled = (): number[] => slides().map((_, index) => index).filter(index => dotColor(index) !== 'rgba(0, 0, 0, 0)')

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

describe('generated controls', () => {
  it('moves with the buttons, up to both ends', async () => {
    await mountWithControls(carousel)
    await clickStart()
    expect(current()).toBe(0)
    for (const index of [1, 2, 3]) {
      await clickEnd()
      await expect.poll(current).toBe(index)
    }
    await clickEnd()
    expect(current()).toBe(3)
    await clickStart()
    await expect.poll(current).toBe(2)
  })

  it('moves the other way in a right-to-left page', async () => {
    await mountWithControls(`<div dir="rtl">${carousel}</div>`)
    const x = root().getBoundingClientRect()
    expect(x.width).toBe(300)
    await clickStart()
    await expect.poll(current).toBe(1)
    await clickEnd()
    await expect.poll(current).toBe(0)
  })

  it('goes to the slide of a dot, without moving the page or changing its URL', async () => {
    await mountWithControls(`<div style="height: 100px"></div>${carousel}<div style="height: 3000px"></div>`)
    window.scrollTo(0, 60)
    const url = location.href
    await clickDot(2)
    await expect.poll(current).toBe(2)
    expect(window.scrollY).toBe(60)
    expect(location.href).toBe(url)
  })

  it('fills the dot of the only slide in view, from the start', async () => {
    await mountWithControls(carousel)
    await expect.poll(filled).toEqual([0])
    list().scrollTo(9999, 0)
    await expect.poll(filled).toEqual([3])
  })

  it('fills the dots of all the slides in view, without skipping any', async () => {
    // Two slides and the edge of a third one.
    document.documentElement.style.setProperty('--so-carousel-slide-size', '125px')
    await mountWithControls(carousel)
    await expect.poll(filled).toEqual([0, 1])
    await clickEnd()
    await expect.poll(filled).toEqual([1, 2])
    await clickEnd()
    await expect.poll(filled).toEqual([2, 3])
  })

  it('fills the dot of a slide in view in a right-to-left page', async () => {
    document.documentElement.style.setProperty('--so-carousel-slide-size', '125px')
    await mountWithControls(`<div dir="rtl">${carousel}</div>`)
    await expect.poll(filled).toEqual([0])
    list().scrollTo(-9999, 0)
    await expect.poll(filled).toEqual([3])
  })

  // When this fails, the browser is fixed: remove the :dir(rtl) rules of the dots.
  it('still needs the workaround for view timelines in right-to-left lists', async () => {
    injectCss(`
      @keyframes seen { from, to { opacity: 0.5 } }
      .plain { display: flex; width: 300px; overflow-x: auto; direction: rtl }
      .plain > * { flex: 0 0 200px; height: 50px; animation-name: seen; animation-timeline: view(x) }
    `)
    mount('<div class="plain"><i></i><i></i><i></i><i></i></div>')
    const seen = (): number[] => [
      ...document.querySelectorAll('.plain > *'),
    ]
      .flatMap((item, index) => getComputedStyle(item).opacity === '0.5'
        ? [index]
        : [])
    await expect.poll(seen).toEqual([2, 3])
  })

  it('has no controls and no space for them when every slide fits', async () => {
    await mountWithControls(carousel)
    document.documentElement.style.setProperty('--so-carousel-slide-size', '50px')
    await expect.poll(() => root().offsetHeight).toBe(100)
  })
})

describe('centered', () => {
  it.each(['ltr', 'rtl'])('fills one dot at each step with the next button (%s)', async (dir) => {
    document.documentElement.style.setProperty('--so-carousel-slide-size', '30%')
    await mountWithControls(`<div dir="${dir}">${centered}</div>`)
    await expect.poll(filled).toEqual([0])
    for (const index of [1, 2, 3]) {
      await (dir === 'rtl'
        ? clickStart()
        : clickEnd())
      await expect.poll(filled).toEqual([index])
      await expect.poll(() => {
        const area = list().getBoundingClientRect()
        const box = slides()[index]!.getBoundingClientRect()
        return Math.abs(box.left + box.width / 2 - area.left - area.width / 2)
      }).toBeLessThan(2)
    }
  })

  it('goes to the slide of a dot', async () => {
    await mountWithControls(centered)
    await clickDot(2)
    await expect.poll(filled).toEqual([2])
  })

  it('has no controls with a single slide', async () => {
    document.documentElement.style.setProperty('--so-carousel-slide-size', '30%')
    mount(centered)
    slides().slice(1).forEach(slide => slide.remove())
    await expect.poll(() => root().offsetHeight).toBe(100)
  })
})
