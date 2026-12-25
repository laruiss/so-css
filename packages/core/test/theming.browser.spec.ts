import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { commands } from 'vitest/browser'
import { cleanup, computed, injectCss, luminance, mount } from '../../../test/css-fixtures.ts'
import tokens from '../src/styles/tokens.css?raw'

/** A stand-in component consuming tokens the way real components do. */
const fixtureCss = `
@layer so.components {
  .so-fixture {
    background-color: var(--so-fixture-bg, var(--so-surface));
    border: 1px solid var(--so-border);
    color: var(--so-text);
  }
  .so-fixture__accent {
    background-color: var(--so-accent);
    color: var(--so-on-accent);
  }
}`

beforeEach(async () => {
  await commands.emulateColorScheme('light')
  injectCss(tokens)
  injectCss(fixtureCss)
  mount(`
    <div class="so-fixture" id="outer"><span class="so-fixture__accent" id="accent">A</span></div>
    <div id="dark-zone" style="color-scheme: dark"><div class="so-fixture" id="inner"></div></div>
  `)
})

afterEach(cleanup)

describe('cascade layers', () => {
  it('lets an unlayered user rule override a more specific library rule', () => {
    injectCss('@layer so.components { #outer.so-fixture.so-fixture { color: rgb(0, 0, 255) } }')
    injectCss('.so-fixture { color: rgb(255, 0, 0) }')
    expect(computed('#outer', 'color')).toBe('rgb(255, 0, 0)')
  })
})

describe('seed color', () => {
  it('recolors accent, surface and border when only the seed changes', () => {
    const before = ['background-color', 'border-top-color'].map(p => computed('#outer', p))
    const accentBefore = computed('#accent', 'background-color')
    document.documentElement.style.setProperty('--so-seed', 'oklch(60% 0.2 30)')
    const after = ['background-color', 'border-top-color'].map(p => computed('#outer', p))
    expect(computed('#accent', 'background-color')).not.toBe(accentBefore)
    expect(after[0]).not.toBe(before[0])
    expect(after[1]).not.toBe(before[1])
  })

  it('keeps surfaces derived from the seed when only the accent is overridden', () => {
    const surfaceBefore = computed('#outer', 'background-color')
    document.documentElement.style.setProperty('--so-accent', 'rgb(200, 0, 0)')
    expect(computed('#accent', 'background-color')).toBe('rgb(200, 0, 0)')
    expect(computed('#outer', 'background-color')).toBe(surfaceBefore)
  })
})

describe('text on accent', () => {
  const supported = CSS.supports('color', 'contrast-color(red)')

  it.runIf(supported)('renders dark text on a very light accent', () => {
    document.documentElement.style.setProperty('--so-seed', 'oklch(96% 0.05 100)')
    expect(luminance(computed('#accent', 'color'))).toBeLessThan(0.2)
  })

  it.runIf(supported)('renders light text on a dark accent', () => {
    document.documentElement.style.setProperty('--so-seed', 'oklch(30% 0.1 260)')
    expect(luminance(computed('#accent', 'color'))).toBeGreaterThan(0.8)
  })
})

describe('color schemes', () => {
  it('follows a dark operating system preference', async () => {
    await commands.emulateColorScheme('dark')
    expect(luminance(computed('#outer', 'background-color'))).toBeLessThan(0.1)
  })

  it('follows a light operating system preference', () => {
    expect(luminance(computed('#outer', 'background-color'))).toBeGreaterThan(0.8)
  })

  it('switches a subtree forced to color-scheme: dark, and only that subtree', () => {
    expect(luminance(computed('#inner', 'background-color'))).toBeLessThan(0.1)
    expect(luminance(computed('#outer', 'background-color'))).toBeGreaterThan(0.8)
  })
})

describe('component tokens', () => {
  it('default to their global token', () => {
    const probe = mount('<div id="probe" style="background-color: var(--so-surface)"></div>')
    expect(computed('#outer', 'background-color')).toBe(getComputedStyle(probe.firstElementChild!).backgroundColor)
  })

  it('can be overridden from the root without affecting other components', () => {
    document.documentElement.style.setProperty('--so-fixture-bg', 'rgb(1, 2, 3)')
    const other = mount('<div id="other" style="background-color: var(--so-surface)"></div>')
    expect(computed('#outer', 'background-color')).toBe('rgb(1, 2, 3)')
    expect(getComputedStyle(other.firstElementChild!).backgroundColor).not.toBe('rgb(1, 2, 3)')
  })
})
