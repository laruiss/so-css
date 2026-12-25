import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { cleanup, computed, injectCss, luminance, mount, renderedColor } from '../../../test/css-fixtures.ts'
import contrast from '../contracts/so-readable-text/contrast.html?raw'
import component from '../src/styles/components/so-readable-text.css?raw'
import tokens from '../src/styles/tokens.css?raw'

/** A solid glyph, so that sampling its center hits painted text. */
const BLOCK = '█'

const layout = `
.stage { display: flex; width: 200px; height: 100px; font-size: 80px; line-height: 100px; }
.half { flex: 1; }
.black { background: black; } .white { background: white; } .red { background: red; }
.overlay { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
.isolated { isolation: isolate; }
`

beforeEach(() => {
  injectCss(tokens)
  injectCss(component)
  injectCss(layout)
})

afterEach(cleanup)

function blendText(content = BLOCK): string {
  return `<span class="so-readable-text" data-mode="blend">${content}</span>`
}

describe('blend mode', () => {
  it('renders white over a black area', async () => {
    const host = mount(`<div class="stage black"><div class="half" style="position:relative"><div class="overlay">${blendText()}</div></div></div>`)
    const [r, g, b] = await renderedColor(host.querySelector('.so-readable-text')!)
    expect(Math.min(r, g, b)).toBeGreaterThan(230)
  })

  it('renders black over a white area', async () => {
    const host = mount(`<div class="stage white"><div class="half" style="position:relative"><div class="overlay">${blendText()}</div></div></div>`)
    const [r, g, b] = await renderedColor(host.querySelector('.so-readable-text')!)
    expect(Math.max(r, g, b)).toBeLessThan(25)
  })

  it('renders light over black and dark over white when spanning both', async () => {
    const host = mount(`
      <div class="stage" style="position:relative">
        <div class="half black"></div><div class="half white"></div>
        <div class="overlay">${blendText(BLOCK + BLOCK)}</div>
      </div>`)
    const text = host.querySelector('.so-readable-text')!
    const left = await renderedColor(text, 0.25)
    const right = await renderedColor(text, 0.75)
    expect(Math.min(...left)).toBeGreaterThan(230)
    expect(Math.max(...right)).toBeLessThan(25)
  })

  it('only blends with content inside its isolated ancestor', async () => {
    const host = mount(`
      <div class="stage red" style="position:relative">
        <div class="overlay isolated">${blendText()}</div>
      </div>`)
    // Without isolation the text would blend with red and turn cyan.
    const [r, g, b] = await renderedColor(host.querySelector('.so-readable-text')!)
    expect(Math.min(r, g, b)).toBeGreaterThan(230)
  })
})

describe('contrast mode', () => {
  it('uses the given background and light text on a dark navy background', () => {
    mount(contrast.replace('Hello', '<b>Hello</b>'))
    expect(computed('.so-readable-text', 'background-color')).toBe('rgb(0, 0, 128)')
    expect(luminance(computed('.so-readable-text', 'color'))).toBeGreaterThan(0.8)
  })

  it('uses dark text on a pale yellow background', () => {
    mount(contrast.replace('navy', 'rgb(255, 250, 200)'))
    expect(luminance(computed('.so-readable-text', 'color'))).toBeLessThan(0.2)
  })
})
