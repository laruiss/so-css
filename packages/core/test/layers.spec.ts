import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildFile, listEntries } from '../scripts/build-css.ts'

const LAYERS = ['so.reset', 'so.tokens', 'so.components']

/** Layer names in their order of first appearance, which is their cascade order. */
function layerOrder(css: string): string[] {
  const names = [
    ...css.matchAll(/@layer\s+([^{;]+)/g),
  ]
    .flatMap(([, list]) => list!.split(',').map(name => name.trim()))
  return [
    ...new Set(names),
  ]
}

describe('layer order', () => {
  it('establishes so.reset, so.tokens, so.components in every built stylesheet', async () => {
    for (const entry of await listEntries()) {
      expect(layerOrder(buildFile(entry)).slice(0, 3), entry).toEqual(LAYERS)
    }
  })

  it('starts every built stylesheet with a layer rule', async () => {
    for (const entry of await listEntries()) {
      expect(buildFile(entry), entry).toMatch(/^@layer /)
    }
  })

  it('leaves no library rule outside the so layers', () => {
    const tokens = buildFile(resolve(import.meta.dirname, '../src/styles/tokens.css'))
    const outside = tokens
      .replace(/@property[^{]*\{[^}]*\}/g, '')
      .replace(/@layer [a-z.,]+;/g, '')
      .replace(/@layer so\.[a-z]+\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}/g, '')
    expect(outside).toBe('')
  })
})
