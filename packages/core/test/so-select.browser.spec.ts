import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { commands, server, userEvent } from 'vitest/browser'
import { cleanup, computed, injectCss, mount } from '../../../test/css-fixtures.ts'
import groups from '../contracts/so-select/groups.html?raw'
import messages from '../contracts/so-select/messages.html?raw'
import component from '../src/styles/components/so-select.css?raw'
import tokens from '../src/styles/tokens.css?raw'

const html = messages.replaceAll('{{id}}', 'field').replaceAll('{{id2}}', 'messages')
const field = (): HTMLSelectElement => document.querySelector('.so-select__field')!
const error = (): HTMLElement => document.querySelector('.so-select__error')!

beforeEach(() => {
  injectCss(tokens)
  injectCss(component)
})

afterEach(cleanup)

describe('field', () => {
  it('is focused by its label', async () => {
    mount(html)
    await userEvent.click(document.querySelector('.so-select__label')!)
    // Chromium also opens the menu, and focuses the current option.
    expect(field().contains(document.activeElement)).toBe(true)
  })

  it('shows its placeholder until something is chosen, and submits the choice with its form', async () => {
    mount(`<form>${html}</form>`)
    const form = document.querySelector('form')!
    expect(field().selectedOptions[0]!.textContent).toBe('Choose a phenomenon')
    expect(field().value).toBe('')
    expect(form.checkValidity()).toBe(false)
    await userEvent.selectOptions(field(), 'aurora')
    expect(form.checkValidity()).toBe(true)
    expect(new FormData(form).get('sky')).toBe('aurora')
  })

  it('does not offer disabled options and groups', () => {
    mount(groups)
    const offered = [
      ...field().options,
    ].filter(option => !option.matches(':disabled')).map(option => option.value)
    expect(offered).toEqual(['', 'halo', 'aurora'])
  })

  it('keeps its style on a page with a CSS reset', () => {
    cleanup()
    // As in Tailwind: a layer declared before those of so-css.
    injectCss('@layer base { * { margin: 0; padding: 0; border: 0 solid } select { font: inherit; background-color: transparent; border-radius: 0 } }')
    injectCss(tokens)
    injectCss(component)
    mount(html)
    expect(computed('.so-select__field', 'padding-left')).toBe('10px')
    expect(computed('.so-select__field', 'border-top-width')).toBe('1px')
    expect(computed('.so-select__field', 'border-top-left-radius')).toBe('8px')
    expect(computed('.so-select__field', 'background-color')).not.toBe('rgba(0, 0, 0, 0)')
  })
})

describe('error message', () => {
  async function makeInvalid(): Promise<void> {
    // Scripted choices do not count as interactions: type the first letter of an option.
    field().focus()
    await userEvent.keyboard('h')
    expect(field().value).toBe('halo')
    // Browsers start a new search after a pause.
    await new Promise(resolve => setTimeout(resolve, 1200))
    await userEvent.keyboard('c')
    expect(field().value).toBe('')
    field().blur()
    await expect.poll(() => error().checkVisibility()).toBe(true)
  }

  it('waits for an interaction, and disappears once the value is valid', async () => {
    mount(html)
    expect(field().validity.valid).toBe(false)
    expect(error().checkVisibility()).toBe(false)
    await makeInvalid()
    await userEvent.selectOptions(field(), 'halo')
    await expect.poll(() => error().checkVisibility()).toBe(false)
  })

  it.runIf(server.browser === 'chromium')('is part of the description only while displayed', async () => {
    mount(html)
    const properties = await commands.accessibleProperties('.so-select__field')
    expect(properties.name).toBe('What did you see?')
    expect(properties.description).toBe('Pick the closest match.')
    await makeInvalid()
    expect((await commands.accessibleProperties('.so-select__field')).description).toBe('Pick the closest match. Choose a phenomenon.')
  })
})

const customizable = CSS.supports('appearance', 'base-select')

it('styles its menu exactly in the engines declared for it', () => {
  expect(customizable).toBe(server.browser !== 'firefox')
})

describe.runIf(customizable)('styled menu', () => {
  it('uses the tokens of the component', () => {
    document.documentElement.style.setProperty('--so-select-border-color', 'rgb(1, 2, 3)')
    document.documentElement.style.setProperty('--so-select-menu-bg', 'rgb(4, 5, 6)')
    document.documentElement.style.setProperty('--so-accent', 'rgb(7, 8, 9)')
    mount(html)
    const menu = getComputedStyle(field(), '::picker(select)')
    expect(menu.borderTopColor).toBe('rgb(1, 2, 3)')
    expect(menu.borderTopLeftRadius).toBe('8px')
    expect(menu.backgroundColor).toBe('rgb(4, 5, 6)')
    expect(getComputedStyle(field().options[1]!, '::checkmark').color).toBe('rgb(7, 8, 9)')
  })

  it('is used with the keyboard', async () => {
    mount(html)
    field().focus()
    await userEvent.keyboard(' ')
    await expect.poll(() => field().matches(':open')).toBe(true)
    await expect.poll(() => document.activeElement).toBe(field().options[0])
    await userEvent.keyboard('{ArrowDown}')
    await expect.poll(() => document.activeElement).toBe(field().options[1])
    expect(getComputedStyle(field().options[1]!).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
    await userEvent.keyboard('{Enter}')
    await expect.poll(() => field().matches(':open')).toBe(false)
    expect(field().value).toBe('halo')
    expect(document.activeElement).toBe(field())
  })

  it('closes on Escape without changing the choice', async () => {
    mount(html)
    field().focus()
    await userEvent.keyboard(' ')
    await expect.poll(() => field().matches(':open')).toBe(true)
    await userEvent.keyboard('{ArrowDown}{Escape}')
    await expect.poll(() => field().matches(':open')).toBe(false)
    expect(field().value).toBe('')
  })
})

it.skipIf(customizable)('keeps a native menu with a styled field elsewhere', () => {
  mount(html)
  expect(computed('.so-select__field', 'appearance')).toBe('auto')
  expect(computed('.so-select__field', 'border-top-left-radius')).toBe('8px')
})

it('uses its border token', () => {
  document.documentElement.style.setProperty('--so-select-border-color', 'rgb(1, 2, 3)')
  mount(html)
  expect(computed('.so-select__field', 'border-top-color')).toBe('rgb(1, 2, 3)')
})
