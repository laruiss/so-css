import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { commands, userEvent } from 'vitest/browser'
import { cleanup, computed, injectCss, mount } from '../../../test/css-fixtures.ts'
import control from '../contracts/so-tooltip/control.html?raw'
import html from '../contracts/so-tooltip/default.html?raw'
import component from '../src/styles/components/so-tooltip.css?raw'
import tokens from '../src/styles/tokens.css?raw'

function setup(placement = 'top', position = 'top: 150px; left: 150px'): void {
  mount(`<button id="before" style="position: fixed; bottom: 0; left: 0">Before</button>
    <div style="position: fixed; ${position}">${control}</div>${html.replace('data-placement="top"', `data-placement="${placement}"`)}`)
}

const tooltip = (): HTMLElement => document.querySelector('.so-tooltip')!
const button = (): HTMLButtonElement => document.querySelector('[interestfor]')!
const before = (): HTMLButtonElement => document.querySelector('#before')!
const shown = (): boolean => tooltip().matches(':popover-open')

beforeEach(async () => {
  await commands.emulateReducedMotion('reduce')
  injectCss(tokens)
  injectCss(component)
  injectCss('[interestfor] { interest-delay: 0s }')
})

afterEach(async () => {
  await userEvent.hover(document.documentElement, {
    position: { x: 1, y: 1 },
  })
  cleanup()
})

async function hover(): Promise<void> {
  await userEvent.hover(button())
  await expect.poll(shown).toBe(true)
}

describe('showing and hiding', () => {
  it('shows on hover and hides when the pointer leaves', async () => {
    setup()
    expect(shown()).toBe(false)
    await hover()
    await userEvent.hover(before())
    await expect.poll(shown).toBe(false)
  })

  it('shows on keyboard focus, which stays on the control', async () => {
    setup()
    before().focus()
    await userEvent.keyboard('{Tab}')
    await expect.poll(shown).toBe(true)
    expect(document.activeElement).toBe(button())
  })

  it('hides on Escape without moving focus', async () => {
    setup()
    before().focus()
    await userEvent.keyboard('{Tab}')
    await expect.poll(shown).toBe(true)
    await userEvent.keyboard('{Escape}')
    await expect.poll(shown).toBe(false)
    expect(document.activeElement).toBe(button())
  })

  it('stays visible while the pointer is over it', async () => {
    setup()
    await hover()
    await userEvent.hover(tooltip())
    await new Promise(resolve => setTimeout(resolve, 300))
    expect(shown()).toBe(true)
  })
})

describe('placement', () => {
  it('is centered above its control by default', async () => {
    setup()
    await hover()
    const [t, b] = [
      tooltip().getBoundingClientRect(),
      button().getBoundingClientRect(),
    ]
    expect(t.bottom).toBeLessThan(b.top)
    expect(Math.abs((t.left + t.right) / 2 - (b.left + b.right) / 2)).toBeLessThan(1)
  })

  it.each([
    [
      'bottom',
      (t: DOMRect, b: DOMRect) => t.top > b.bottom,
    ],
    [
      'start',
      (t: DOMRect, b: DOMRect) => t.right < b.left,
    ],
    [
      'end',
      (t: DOMRect, b: DOMRect) => t.left > b.right,
    ],
  ])('can be placed on the %s side', async (placement, isPlaced) => {
    setup(placement)
    await hover()
    expect(isPlaced(tooltip().getBoundingClientRect(), button().getBoundingClientRect())).toBe(true)
  })

  it('moves below when there is no space above', async () => {
    setup('top', 'top: 0; left: 150px')
    await hover()
    expect(tooltip().getBoundingClientRect().top).toBeGreaterThan(button().getBoundingClientRect().bottom)
  })
})

describe('accessibility and theming', () => {
  it('describes its control, even while hidden', async () => {
    setup()
    expect((await commands.accessibleProperties('[interestfor]')).description).toBe('Saves a draft')
  })

  it('uses its background token', () => {
    document.documentElement.style.setProperty('--so-tooltip-bg', 'rgb(1, 2, 3)')
    setup()
    expect(computed('.so-tooltip', 'background-color')).toBe('rgb(1, 2, 3)')
  })

  it('fades in, unless the user prefers reduced motion', async () => {
    document.documentElement.style.setProperty('--so-duration', '10s')
    setup()
    await hover()
    expect(tooltip().getAnimations().length).toBe(0)
    await userEvent.hover(before())
    await expect.poll(shown).toBe(false)
    await commands.emulateReducedMotion('no-preference')
    await hover()
    expect(tooltip().getAnimations().length).toBeGreaterThan(0)
  })
})
