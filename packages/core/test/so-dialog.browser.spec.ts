import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { commands, userEvent } from 'vitest/browser'
import { cleanup, computed, injectCss, mount } from '../../../test/css-fixtures.ts'
import dialogHtml from '../contracts/so-dialog/default.html?raw'
import opener from '../contracts/so-dialog/opener.html?raw'
import component from '../src/styles/components/so-dialog.css?raw'
import tokens from '../src/styles/tokens.css?raw'

/** The contract markup, with its generated id placeholder filled in. */
function markup(closedby = 'closerequest'): string {
  return `${opener}${dialogHtml.replaceAll('{{id}}', 'confirm-title').replace('closedby="closerequest"', `closedby="${closedby}"`)}`
}

function dialog(): HTMLDialogElement {
  return document.querySelector('dialog.so-dialog')!
}

function openerButton(): HTMLButtonElement {
  return document.querySelector('button[command="show-modal"]')!
}

async function open(): Promise<void> {
  // Keyboard activation: some engines do not focus buttons on click, and
  // focus can only return to the opener if the opener had it.
  openerButton().focus()
  await userEvent.keyboard('{Enter}')
  await expect.poll(() => dialog().open).toBe(true)
}

async function settle(): Promise<void> {
  await Promise.all(dialog().getAnimations({ subtree: true }).map(animation => animation.finished.catch(() => {})))
}

beforeEach(async () => {
  await commands.emulateReducedMotion('reduce')
  injectCss(tokens)
  injectCss(component)
})

afterEach(() => {
  if (dialog()?.open)
    dialog().close()
  cleanup()
})

describe('opening', () => {
  it('opens as a modal from a declarative control, moving focus inside', async () => {
    mount(markup())
    await open()
    expect(dialog().matches(':modal')).toBe(true)
    expect(dialog().contains(document.activeElement)).toBe(true)
  })

  it('is named by its title', () => {
    mount(markup())
    expect(document.getElementById(dialog().getAttribute('aria-labelledby')!)!.textContent).toBe('Delete file?')
  })
})

describe('page with a CSS reset', () => {
  it('stays centered, with a bold title', async () => {
    cleanup()
    // As in Tailwind: a layer declared before those of so-css.
    injectCss('@layer base { * { margin: 0 } h2 { font-weight: inherit } }')
    injectCss(tokens)
    injectCss(component)
    mount(markup())
    await open()
    const { left, right, top, bottom } = dialog().getBoundingClientRect()
    expect(Math.abs(left + right - document.documentElement.clientWidth)).toBeLessThanOrEqual(1)
    expect(Math.abs(top + bottom - window.innerHeight)).toBeLessThanOrEqual(1)
    expect(computed('.so-dialog__title', 'font-weight')).toBe('700')
  })
})

describe('closing', () => {
  it('closes on Escape and returns focus to the opening control', async () => {
    mount(markup())
    await open()
    await userEvent.keyboard('{Escape}')
    await expect.poll(() => dialog().open).toBe(false)
    expect(document.activeElement).toBe(openerButton())
  })

  it('closes with the built-in close button', async () => {
    mount(markup())
    await open()
    await userEvent.click(document.querySelector('.so-dialog__close')!)
    await expect.poll(() => dialog().open).toBe(false)
  })

  it('closes with an action using the close command', async () => {
    mount(markup())
    await open()
    await userEvent.click(document.querySelector('.so-dialog__actions button')!)
    await expect.poll(() => dialog().open).toBe(false)
  })
})

describe('dismissal options', () => {
  it('closes on an outside click with closedby="any"', async () => {
    mount(markup('any'))
    await open()
    await settle()
    await commands.mouseClickAt(5, 5)
    await expect.poll(() => dialog().open).toBe(false)
  })

  it('stays open on an outside click by default', async () => {
    mount(markup())
    await open()
    await settle()
    await commands.mouseClickAt(5, 5)
    await new Promise(resolve => setTimeout(resolve, 100))
    expect(dialog().open).toBe(true)
  })

  it('stays open on Escape with closedby="none"', async () => {
    mount(markup('none'))
    await open()
    await userEvent.keyboard('{Escape}')
    await new Promise(resolve => setTimeout(resolve, 100))
    expect(dialog().open).toBe(true)
  })
})

describe('animations', () => {
  const keepsTopLayer = CSS.supports('overlay', 'auto')

  it('fades in when opening', async () => {
    await commands.emulateReducedMotion('no-preference')
    // Long enough to still be running when a slow machine looks at it.
    document.documentElement.style.setProperty('--so-duration', '5s')
    mount(markup())
    await open()
    expect(dialog().getAnimations().length).toBeGreaterThan(0)
  })

  it.runIf(keepsTopLayer)('stays visible in the top layer while its exit animation plays', async () => {
    await commands.emulateReducedMotion('no-preference')
    mount(markup())
    await open()
    await settle()
    dialog().close()
    expect(getComputedStyle(dialog()).display).not.toBe('none')
    expect(dialog().getAnimations().length).toBeGreaterThan(0)
    // Kept in the top layer during the transition, not dropped back into the flow.
    expect(getComputedStyle(dialog()).getPropertyValue('overlay')).toBe('auto')
    await settle()
    expect(getComputedStyle(dialog()).display).toBe('none')
  })

  it.skipIf(keepsTopLayer)('closes immediately where the engine cannot keep it in the top layer', async () => {
    await commands.emulateReducedMotion('no-preference')
    mount(markup())
    await open()
    await settle()
    await userEvent.keyboard('{Escape}')
    await expect.poll(() => dialog().open).toBe(false)
    expect(getComputedStyle(dialog()).display).toBe('none')
    expect(document.activeElement).toBe(openerButton())
  })

  it('appears without animation when the user prefers reduced motion', async () => {
    mount(markup())
    await open()
    expect(dialog().getAnimations().length).toBe(0)
  })
})

describe('theming', () => {
  it('uses the backdrop token', async () => {
    document.documentElement.style.setProperty('--so-dialog-backdrop', 'rgb(0 0 0 / 0.5)')
    mount(markup())
    await open()
    expect(getComputedStyle(dialog(), '::backdrop').backgroundColor).toBe('rgba(0, 0, 0, 0.5)')
  })
})
