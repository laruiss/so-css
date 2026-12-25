import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import * as vue from '../src/index'
import * as meta from '../src/meta'

const root = resolve(import.meta.dirname, '../../..')
const usage = readFileSync(resolve(root, 'docs/guide/usage.md'), 'utf8')
const coreExports = JSON.parse(readFileSync(resolve(root, 'packages/core/package.json'), 'utf8')).exports as Record<string, string>

/** Source stylesheet behind a `@so-css/core/<file>.css` import. */
function sourceOf(specifier: string): string {
  const file = specifier.replace('@so-css/core/', '')
  if (!(`./${file}` in coreExports) && !('./*.css' in coreExports)) {
    throw new Error(`${specifier} is not exported`)
  }
  return file === 'tokens.css' || file === 'all.css'
    ? resolve(root, 'packages/core/src/styles', file)
    : resolve(root, 'packages/core/src/styles/components', file)
}

describe('usage documentation snippets', () => {
  it('only names components exported by @so-css/vue', () => {
    const named = new Set(usage.match(/\bSo[A-Z]\w+/g))
    expect(named.size).toBeGreaterThan(0)
    for (const name of named) {
      expect(vue, name).toHaveProperty(name)
    }
  })

  it('imports soCssResolver from @so-css/vue/meta, and it resolves the documented component', () => {
    expect(usage).toContain(`import { soCssResolver } from '@so-css/vue/meta'`)
    expect(meta.soCssResolver('SoReadableText')?.sideEffects).toContain('@so-css/core/so-readable-text.css')
  })

  it('only imports stylesheets that core publishes', () => {
    const imports = usage.match(/@so-css\/core\/[\w-]+\.css/g)!
    expect(imports.length).toBeGreaterThan(2)
    for (const specifier of imports) {
      expect(existsSync(sourceOf(specifier)), specifier).toBe(true)
    }
  })

  it('uses plain HTML that matches the published contract classes and attributes', () => {
    expect(usage).toContain('class="so-readable-text" data-mode="contrast" style="--so-readable-text-bg: navy"')
    expect(readFileSync(resolve(root, 'packages/core/contracts/so-readable-text/contrast.html'), 'utf8'))
      .toContain('class="so-readable-text" data-mode="contrast" style="--so-readable-text-bg: navy"')
  })
})
