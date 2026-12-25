import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { commands, userEvent } from 'vitest/browser'
import { cleanup, injectCss, mount } from '../../../test/css-fixtures.ts'
import nested from '../contracts/so-toc/nested.html?raw'
import component from '../src/styles/components/so-toc.css?raw'
import tokens from '../src/styles/tokens.css?raw'

const page = `
.so-toc { position: fixed; inset-block-start: 0; inset-inline-end: 0; width: 160px; }
.section { height: 1200px; }
`

function link(id: string): HTMLAnchorElement {
  return document.querySelector(`.so-toc__link[href="#${id}"]`)!
}

function currentLinks(): string[] {
  return [
    ...document.querySelectorAll('.so-toc__link'),
  ]
    .filter(a => a.matches(':target-current'))
    .map(a => a.getAttribute('href')!)
}

beforeEach(async () => {
  await commands.emulateReducedMotion('reduce')
  injectCss(tokens)
  injectCss(component)
  injectCss(page)
  mount(`${nested}${['intro', 'api', 'props', 'slots'].map(id => `<section class="section" id="${id}"><h2>${id}</h2></section>`).join('')}`)
  window.scrollTo(0, 0)
})

afterEach(() => {
  cleanup()
  window.scrollTo(0, 0)
  history.replaceState(null, '', location.pathname + location.search)
})

describe('scroll-spy', () => {
  it('highlights only the link of the section in view after scrolling', async () => {
    document.getElementById('api')!.scrollIntoView()
    await expect.poll(currentLinks).toEqual(['#api'])
    expect(getComputedStyle(link('api')).fontWeight).toBe('600')
    expect(getComputedStyle(link('intro')).fontWeight).not.toBe('600')
  })

  it('highlights a link after following it', async () => {
    await userEvent.click(link('props'))
    await expect.poll(currentLinks).toEqual(['#props'])
    expect(Math.abs(document.getElementById('props')!.getBoundingClientRect().top)).toBeLessThan(1)
  })

  it('uses the themed current-entry tokens', async () => {
    document.documentElement.style.setProperty('--so-toc-current-color', 'rgb(255, 0, 0)')
    document.getElementById('slots')!.scrollIntoView()
    await expect.poll(currentLinks).toEqual(['#slots'])
    expect(getComputedStyle(link('slots')).color).toBe('rgb(255, 0, 0)')
  })
})

describe('reduced motion', () => {
  it('scrolls smoothly by default', async () => {
    await commands.emulateReducedMotion('no-preference')
    expect(getComputedStyle(document.documentElement).scrollBehavior).toBe('smooth')
  })

  it('jumps without animation when the user prefers reduced motion', async () => {
    expect(getComputedStyle(document.documentElement).scrollBehavior).toBe('auto')
    await userEvent.click(link('slots'))
    // A smooth scroll would still be on its way right after the click.
    expect(Math.abs(document.getElementById('slots')!.getBoundingClientRect().top)).toBeLessThan(1)
  })
})
