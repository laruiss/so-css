import { afterEach, beforeEach, expect, it } from 'vitest'
import { commands } from 'vitest/browser'
import { cleanup, injectCss, mount } from '../../../test/css-fixtures.ts'
import flat from '../contracts/so-toc/flat.html?raw'
import component from '../src/styles/components/so-toc.css?raw'
import tokens from '../src/styles/tokens.css?raw'

beforeEach(() => {
  injectCss(tokens)
  injectCss(component)
  injectCss('.so-toc { position: fixed; top: 0; right: 0 } section { height: 1200px }')
  mount(`${flat}<section id="intro"></section><section id="api"></section>`)
})

afterEach(() => {
  cleanup()
  window.scrollTo(0, 0)
})

// Records what assistive technologies are told about the current entry.
// If this starts failing, Chromium changed its behavior: update the docs.
it('does not expose the current entry as current to assistive technologies', async () => {
  document.getElementById('api')!.scrollIntoView()
  await expect.poll(() => document.querySelector('[href="#api"]')!.matches(':target-current')).toBe(true)
  const current = await commands.accessibleProperties('.so-toc__link[href="#api"]')
  const other = await commands.accessibleProperties('.so-toc__link[href="#intro"]')
  expect(current.role).toBe('link')
  expect(current.name).toBe('API')
  expect(current.properties).not.toHaveProperty('current')
  // Same states as any other link; only the target URL differs.
  const { url: _currentUrl, ...currentStates } = current.properties
  const { url: _otherUrl, ...otherStates } = other.properties
  expect(currentStates).toEqual(otherStates)
  expect(currentStates).toEqual({ focusable: true })
})
