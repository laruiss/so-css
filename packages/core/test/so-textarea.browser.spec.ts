import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { commands, server, userEvent } from 'vitest/browser'
import { cleanup, computed, injectCss, mount, renderedColor } from '../../../test/css-fixtures.ts'
import messages from '../contracts/so-textarea/messages.html?raw'
import options from '../contracts/so-textarea/options.html?raw'
import component from '../src/styles/components/so-textarea.css?raw'
import tokens from '../src/styles/tokens.css?raw'

const html = messages.replaceAll('{{id}}', 'field').replaceAll('{{id2}}', 'messages')
const field = (): HTMLTextAreaElement => document.querySelector('.so-textarea__field')!
const error = (): HTMLElement => document.querySelector('.so-textarea__error')!
const lines = (count: number): string => Array.from({ length: count }).fill('x').join('\n')

/** Height of the text area in lines, without padding and borders. */
function visibleLines(): number {
  const style = getComputedStyle(field())
  const inner = field().getBoundingClientRect().height - Number.parseFloat(style.paddingTop) * 2 - 2
  return Math.round(inner / Number.parseFloat(style.lineHeight) * 10) / 10
}

beforeEach(() => {
  injectCss(tokens)
  injectCss(component)
})

afterEach(cleanup)

describe('field', () => {
  it('is focused by its label', async () => {
    mount(html)
    await userEvent.click(document.querySelector('.so-textarea__label')!)
    expect(document.activeElement).toBe(field())
  })

  it('is submitted with its form', async () => {
    mount(`<form>${html}</form>`)
    await userEvent.fill(field(), 'A halo')
    expect(new FormData(document.querySelector('form')!).get('note')).toBe('A halo')
  })
})

describe('height', () => {
  it('follows the text between the default limits, then scrolls', async () => {
    mount(html)
    expect(visibleLines()).toBe(3)
    await userEvent.fill(field(), lines(7))
    expect(visibleLines()).toBe(7)
    await userEvent.fill(field(), lines(30))
    expect(visibleLines()).toBe(12)
    expect(field().scrollHeight).toBeGreaterThan(field().clientHeight)
    await userEvent.fill(field(), 'x')
    expect(visibleLines()).toBe(3)
  })

  it('uses the given limits', async () => {
    mount(options)
    expect(visibleLines()).toBe(2)
    await userEvent.fill(field(), lines(30))
    expect(visibleLines()).toBe(6)
  })
})

describe('error message', () => {
  async function makeInvalid(): Promise<void> {
    await userEvent.fill(field(), 'x')
    await userEvent.clear(field())
    field().blur()
    await expect.poll(() => computed('.so-textarea__error', 'display')).toBe('block')
  }

  it('waits for an interaction, and disappears once the value is valid', async () => {
    mount(html)
    expect(field().validity.valid).toBe(false)
    expect(error().checkVisibility()).toBe(false)
    await makeInvalid()
    await userEvent.fill(field(), 'A halo')
    await expect.poll(() => error().checkVisibility()).toBe(false)
  })

  it.runIf(server.browser === 'chromium')('is part of the description only while displayed', async () => {
    mount(html)
    const description = async (): Promise<string | undefined> => (await commands.accessibleProperties('.so-textarea__field')).description
    expect(await description()).toBe('One or two sentences.')
    await makeInvalid()
    expect(await description()).toBe('One or two sentences. Write a few words.')
  })
})

it('uses its border token', () => {
  document.documentElement.style.setProperty('--so-textarea-border-color', 'rgb(1, 2, 3)')
  mount(html)
  expect(computed('.so-textarea__field', 'border-top-color')).toBe('rgb(1, 2, 3)')
})

it('paints the placeholder with the hint color', async () => {
  // Rendered pixels: Firefox reports styles it does not paint.
  document.documentElement.style.setProperty('--so-textarea-hint-color', 'rgb(200, 0, 0)')
  mount(html.replace('<textarea', '<textarea placeholder="████████" style="font: 40px/1 monospace; padding: 0; width: 160px"'))
  const [red, green, blue] = await renderedColor(field(), 0.3, 0.2)
  expect(red).toBeGreaterThan(150)
  expect(Math.max(green, blue)).toBeLessThan(60)
})
