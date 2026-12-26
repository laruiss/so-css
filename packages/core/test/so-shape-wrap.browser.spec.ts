import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { commands } from 'vitest/browser'
import { cleanup, injectCss, mount } from '../../../test/css-fixtures.ts'
import component from '../src/styles/components/so-shape-wrap.css?raw'
import tokens from '../src/styles/tokens.css?raw'
import circle from './fixtures/images/circle.png?url'
import square from './fixtures/images/square.png?url'

const CROSS_ORIGIN = 'https://images.so-css.invalid/circle.png'

/** Twenty one-line paragraphs, so the start of each line can be measured. */
const LINES = Array.from({ length: 20 }, (_, i) => `<p class="line" data-line="${i}">x</p>`).join('')

beforeEach(() => {
  injectCss(tokens)
  injectCss(component)
  injectCss(`
    .stage { width: 600px; font: 10px/10px monospace; }
    .stage .line { margin: 0; }
    .so-shape-wrap__visual { width: 200px; max-width: none; }
  `)
})

afterEach(cleanup)

function render(src: string, { side = 'start', style = '', dir = 'ltr', image = true } = {}): HTMLElement {
  const visual = image
    ? `<img class="so-shape-wrap__visual" src="${src}" alt="" style="shape-outside: var(--so-shape-wrap-shape, url(&quot;${src}&quot;))">`
    : `<div class="so-shape-wrap__visual" style="height: 200px"></div>`
  return mount(`<div class="stage" dir="${dir}"><div class="so-shape-wrap" data-side="${side}" style="${style}">${visual}${LINES}</div><p id="after">after</p></div>`)
}

async function loaded(host: HTMLElement): Promise<void> {
  await Promise.all([
    ...host.querySelectorAll('img'),
  ].map(img => img.decode().catch(() => {})))
  // Image-based shapes are computed once the image is available.
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

/** Horizontal position where the text of line `i` starts, relative to the component. */
function lineStart(host: HTMLElement, i: number): number {
  const text = host.querySelector(`[data-line="${i}"]`)!.firstChild!
  const range = document.createRange()
  range.selectNodeContents(text)
  return range.getBoundingClientRect().left - host.querySelector('.so-shape-wrap')!.getBoundingClientRect().left
}

describe('layout', () => {
  it('contains the float', async () => {
    const host = render(square)
    host.querySelector('.so-shape-wrap')!.replaceChildren(host.querySelector('img')!, Object.assign(document.createElement('p'), { textContent: 'short' }))
    await loaded(host)
    const image = host.querySelector('img')!.getBoundingClientRect()
    expect(host.querySelector('.so-shape-wrap')!.getBoundingClientRect().height).toBeGreaterThanOrEqual(image.height)
    expect(host.querySelector('#after')!.getBoundingClientRect().top).toBeGreaterThanOrEqual(image.bottom)
  })

  it('puts the visual on the right with the end side in a left-to-right document', async () => {
    const host = render(square, { side: 'end' })
    await loaded(host)
    const root = host.querySelector('.so-shape-wrap')!.getBoundingClientRect()
    expect(Math.round(host.querySelector('img')!.getBoundingClientRect().right)).toBe(Math.round(root.right))
  })

  it('puts the visual on the right with the default side in a right-to-left document', async () => {
    const host = render(square, { dir: 'rtl' })
    await loaded(host)
    const root = host.querySelector('.so-shape-wrap')!.getBoundingClientRect()
    expect(Math.round(host.querySelector('img')!.getBoundingClientRect().right)).toBe(Math.round(root.right))
  })
})

describe('outline', () => {
  it('wraps text closer to an image\'s transparent corners than to its box', async () => {
    const host = render(circle, { style: '--so-shape-wrap-margin: 0px' })
    await loaded(host)
    // Line 0 sits next to a transparent corner, line 10 next to the widest part of the circle.
    // The outline has its own image request, which may end after the visible image is ready.
    await expect.poll(() => lineStart(host, 10) - lineStart(host, 0), { timeout: 5000 }).toBeGreaterThan(50)
    expect(lineStart(host, 10)).toBeGreaterThanOrEqual(199)
  })

  it('keeps the configured margin between the outline and the text', async () => {
    const host = render(circle, { style: '--so-shape-wrap-margin: 30px' })
    await loaded(host)
    expect(lineStart(host, 10)).toBeGreaterThanOrEqual(229)
  })

  it('follows a geometric shape whatever the image transparency', async () => {
    const host = render(square, { style: '--so-shape-wrap-shape: circle(50%); --so-shape-wrap-margin: 0px' })
    await loaded(host)
    expect(lineStart(host, 0)).toBeLessThan(lineStart(host, 10) - 50)
  })

  it('follows a geometric shape on a custom visual', async () => {
    const host = render('', { image: false, style: '--so-shape-wrap-shape: polygon(0 0, 100% 0, 0 100%); --so-shape-wrap-margin: 0px' })
    await loaded(host)
    expect(lineStart(host, 18)).toBeLessThan(lineStart(host, 1) - 100)
  })

  it('falls back to the rectangle for a cross-origin image without CORS headers', async () => {
    await commands.serveCrossOrigin(CROSS_ORIGIN, 'packages/core/test/fixtures/images/circle.png', 'image/png')
    const host = render(CROSS_ORIGIN, { style: '--so-shape-wrap-margin: 0px' })
    await loaded(host)
    expect(host.querySelector('img')!.naturalWidth).toBe(200)
    expect(Math.round(lineStart(host, 0))).toBe(Math.round(lineStart(host, 10)))
  })
})
