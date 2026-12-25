import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = resolve(import.meta.dirname, '../../..')
const stylesDir = resolve(import.meta.dirname, '../src/styles')

function readStyles(dir: string): string {
  return readdirSync(dir, { withFileTypes: true })
    .map(entry => entry.isDirectory()
      ? readStyles(join(dir, entry.name))
      : readFileSync(join(dir, entry.name), 'utf8'))
    .join('\n')
}

describe('theming documentation', () => {
  it('only documents tokens that exist in the core stylesheets', () => {
    const doc = readFileSync(join(root, 'docs/guide/theming.md'), 'utf8')
    const styles = readStyles(stylesDir)
    const documented = new Set(doc.match(/--so-[a-z][a-z-]*[a-z]/g))
    expect(documented.size).toBeGreaterThan(10)
    for (const token of documented) {
      expect(styles, `${token} is documented but not defined`).toContain(token)
    }
  })
})
