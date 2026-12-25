import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildFile } from '../scripts/build-css.ts'

const stylesDir = resolve(import.meta.dirname, '../src/styles')
const components = readdirSync(join(stylesDir, 'components')).filter(file => file.endsWith('.css'))

/** Distinct component ids (`so-dialog` for `.so-dialog__title`) a stylesheet targets. */
function targetedComponents(css: string): Set<string> {
  return new Set([
    ...css.matchAll(/\.(so-[a-z0-9-]+)(?:__[a-z0-9-]+)?(?![a-z0-9_-])/g),
  ].map(([, id]) => id!))
}

describe('stylesheet layout', () => {
  it('aggregates the tokens and every component in all.css', () => {
    const all = readFileSync(join(stylesDir, 'all.css'), 'utf8')
    expect(all).toContain(`@import './tokens.css';`)
    for (const file of components) {
      expect(all, `all.css must import ${file}`).toContain(`@import './components/${file}';`)
    }
  })

  it.each(components.map(file => [file]))('%s only styles its own component', (file) => {
    const id = file.replace(/\.css$/, '')
    const targeted = targetedComponents(buildFile(join(stylesDir, 'components', file)))
    expect([...targeted]).toEqual([id])
  })

  it('keeps the tokens stylesheet free of component styles', () => {
    expect(targetedComponents(buildFile(join(stylesDir, 'tokens.css'))).size).toBe(0)
  })
})
