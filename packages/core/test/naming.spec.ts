import { describe, expect, it } from 'vitest'
import { buildFile, listEntries } from '../scripts/build-css.ts'
import { namingViolations } from './naming'

describe('so- naming check', () => {
  it('reports unprefixed classes, custom properties and layers', () => {
    const css = '@layer app{.button{color:var(--brand)}}.so-ok{--so-ok:1}'
    expect(namingViolations(css)).toEqual(['class .button', 'custom property --brand', 'layer app'])
  })

  it('ignores numbers, strings and urls', () => {
    expect(namingViolations('.so-a{opacity:.5;content:".x";background:url(a.png)}')).toEqual([])
  })

  it('passes on every built stylesheet', async () => {
    for (const entry of await listEntries()) {
      expect(namingViolations(buildFile(entry)), entry).toEqual([])
    }
  })
})
