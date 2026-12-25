import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildFile } from '../scripts/build-css.ts'

const fixture = resolve(import.meta.dirname, 'fixtures/modern.css')

/** Removes whitespace so that only minification differences are ignored. */
function squash(css: string): string {
  return css.replace(/\s+/g, '').replace(/;\}/g, '}')
}

describe('core CSS build', () => {
  it('minifies without lowering modern syntax', () => {
    const output = buildFile(fixture)
    expect(output.length).toBeLessThan(readFileSync(fixture, 'utf8').length)
    expect(squash(output)).toBe(squash(readFileSync(fixture, 'utf8')))
  })

  it.each([
    ['nesting', '&.so-fixture__inner'],
    ['oklch()', 'oklch(20%.02250)'],
    ['light-dark()', 'light-dark('],
    ['relative colors', 'oklch(fromvar(--so-seed)'],
    ['contrast-color()', 'contrast-color(var(--so-accent))'],
    ['@scope', '@scope(.so-fixture)'],
  ])('keeps %s', (_, expected) => {
    expect(squash(buildFile(fixture))).toContain(expected)
  })
})
