import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { commands, userEvent } from 'vitest/browser'
import { cleanup, computed, injectCss, mount } from '../../../test/css-fixtures.ts'
import panel from '../contracts/so-accordion/default.html?raw'
import heading from '../contracts/so-accordion/heading.html?raw'
import options from '../contracts/so-accordion/options.html?raw'
import component from '../src/styles/components/so-accordion.css?raw'
import tokens from '../src/styles/tokens.css?raw'

const named = options.replace(' open', '')

function panels(): HTMLDetailsElement[] {
  return [
    ...document.querySelectorAll<HTMLDetailsElement>('details.so-accordion'),
  ]
}

function header(index = 0): HTMLElement {
  return document.querySelectorAll<HTMLElement>('.so-accordion__header')[index]!
}

function body(index = 0): HTMLElement {
  return document.querySelectorAll<HTMLElement>('.so-accordion__body')[index]!
}

beforeEach(async () => {
  await commands.emulateReducedMotion('reduce')
  injectCss(tokens)
  injectCss(component)
})

afterEach(cleanup)

describe('toggling', () => {
  it('shows and hides the content with the pointer', async () => {
    mount(panel)
    expect(body().checkVisibility({ contentVisibilityAuto: true })).toBe(false)
    await userEvent.click(header())
    await expect.poll(() => panels()[0]!.open).toBe(true)
    expect(body().getBoundingClientRect().height).toBeGreaterThan(0)
    await userEvent.click(header())
    await expect.poll(() => panels()[0]!.open).toBe(false)
  })

  it.each(['{Enter}', ' '])('toggles with the keyboard (%s)', async (key) => {
    mount(panel)
    header().focus()
    await userEvent.keyboard(key)
    await expect.poll(() => panels()[0]!.open).toBe(true)
    await userEvent.keyboard(key)
    await expect.poll(() => panels()[0]!.open).toBe(false)
  })

  it('toggles from a heading used as the title, which takes the look of the header', async () => {
    mount(heading)
    expect(computed('.so-accordion__header h3', 'font-size')).toBe(computed('.so-accordion__header', 'font-size'))
    await userEvent.click(document.querySelector('.so-accordion__header h3')!)
    await expect.poll(() => panels()[0]!.open).toBe(true)
  })

  it('can start open, and be closed', async () => {
    mount(options)
    expect(panels()[0]!.open).toBe(true)
    await userEvent.click(header())
    await expect.poll(() => panels()[0]!.open).toBe(false)
  })
})

describe('groups', () => {
  it('keeps independent panels open together', async () => {
    mount(panel + panel)
    await userEvent.click(header(0))
    await userEvent.click(header(1))
    await expect.poll(() => panels().map(p => p.open)).toEqual([true, true])
  })

  it('closes the other panels sharing its name', async () => {
    mount(named + named)
    await userEvent.click(header(0))
    await expect.poll(() => panels().map(p => p.open)).toEqual([true, false])
    await userEvent.click(header(1))
    await expect.poll(() => panels().map(p => p.open)).toEqual([false, true])
  })
})

describe('appearance', () => {
  it('joins adjacent panels with a single separator and rounded outer corners', () => {
    mount(panel + panel + panel)
    const styles = panels().map(p => getComputedStyle(p))
    expect(styles.map(s => s.borderTopWidth)).toEqual(['1px', '0px', '0px'])
    expect(styles.map(s => s.borderBottomWidth)).toEqual(['1px', '1px', '1px'])
    expect(styles.map(s => s.borderTopLeftRadius)).toEqual(['8px', '0px', '0px'])
    expect(styles.map(s => s.borderBottomRightRadius)).toEqual(['0px', '0px', '8px'])
    expect(panels()[1]!.getBoundingClientRect().top).toBe(panels()[0]!.getBoundingClientRect().bottom)
  })

  it('uses its background token', () => {
    document.documentElement.style.setProperty('--so-accordion-bg', 'rgb(1, 2, 3)')
    mount(panel)
    expect(computed('.so-accordion', 'background-color')).toBe('rgb(1, 2, 3)')
  })
})

describe('height animation', () => {
  // getAnimations() does not list transitions of ::details-content: measure the panel instead.
  const animates = CSS.supports('interpolate-size', 'allow-keywords')
  const height = (): number => panels()[0]!.getBoundingClientRect().height

  /** Opens a tall panel with a slow transition and returns its height once opening has started. */
  async function openTall(): Promise<{ closed: number, opening: number }> {
    document.documentElement.style.setProperty('--so-duration', '3s')
    mount(panel.replace('No.', '<div style="height: 1000px"></div>'))
    const closed = height()
    panels()[0]!.open = true
    await new Promise(resolve => setTimeout(resolve, 100))
    return {
      closed,
      opening: height(),
    }
  }

  it.runIf(animates)('opens gradually', async () => {
    await commands.emulateReducedMotion('no-preference')
    const { closed, opening } = await openTall()
    expect(opening).toBeGreaterThan(closed)
    expect(opening).toBeLessThan(closed + 1000)
  })

  it.skipIf(animates)('opens at full height at once elsewhere', async () => {
    await commands.emulateReducedMotion('no-preference')
    const { closed, opening } = await openTall()
    expect(opening).toBeGreaterThanOrEqual(closed + 1000)
  })

  it('opens at full height at once when the user prefers reduced motion', async () => {
    const { closed, opening } = await openTall()
    expect(opening).toBeGreaterThanOrEqual(closed + 1000)
  })
})
