import type { CompatDeclaration } from '@so-css/core/compat'
import { renderToString } from '@vue/server-renderer'
import { afterEach, describe, expect, it } from 'vitest'
import { commands } from 'vitest/browser'
import { createSSRApp } from 'vue'
import unsupported from '../../../../packages/core/test/fixtures/compat/so-fixture-chromium-only.json'
import supported from '../../../../packages/core/test/fixtures/compat/so-fixture-everywhere.json'
import { cleanup, mount } from '../../../../test/css-fixtures.ts'
import themeCss from '../style.css?raw'
import CompatWarning from './CompatWarning.vue'

/** Server-renders the warning, as VitePress does, so the markup holds no script. */
async function render(declaration: CompatDeclaration): Promise<string> {
  return `<style>${themeCss}</style>${await renderToString(createSSRApp(CompatWarning, { declaration }))}`
}

function isVisible(selector: string): boolean {
  const element = document.querySelector(selector)
  return !!element && getComputedStyle(element).display !== 'none'
}

afterEach(cleanup)

describe('compatWarning', () => {
  it('is shown, naming the missing feature, when a required feature is unsupported', async () => {
    mount(await render(unsupported as CompatDeclaration))
    expect(isVisible('.compat-warning')).toBe(true)
    expect(isVisible('[data-feature="unknown-feature"]')).toBe(true)
    expect(document.querySelector('[data-feature="unknown-feature"]')!.textContent).toContain('Unknown feature')
  })

  it('is hidden when every required feature is supported', async () => {
    mount(await render(supported as CompatDeclaration))
    expect(isVisible('.compat-warning')).toBe(false)
  })

  it('ignores enhancements the browser lacks', async () => {
    mount(await render({
      ...(supported as CompatDeclaration),
      enhancements: [
        {
          id: 'missing',
          name: 'Missing',
          supports: '(display: so-unknown)',
          bcd: ['css.properties.overlay'],
          engines: { chromium: '117', gecko: false, webkit: false },
        },
      ],
    }))
    expect(isVisible('.compat-warning')).toBe(false)
  })

  it('is still shown with JavaScript disabled', async () => {
    const html = await render(unsupported as CompatDeclaration)
    await expect(commands.isVisibleWithoutJs(html, '.compat-warning')).resolves.toBe(true)
    await expect(commands.isVisibleWithoutJs(await render(supported as CompatDeclaration), '.compat-warning')).resolves.toBe(false)
  })
})
