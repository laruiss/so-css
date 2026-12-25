import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { findLogic } from './no-logic'

const fixtures = resolve(import.meta.dirname, 'fixtures')
const componentsDir = resolve(import.meta.dirname, '../src/components')

function vueFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? vueFiles(join(dir, entry.name))
    : entry.name.endsWith('.vue')
      ? [
          join(dir, entry.name),
        ]
      : [])
}

describe('no-logic check', () => {
  it('reports state, lifecycle, DOM access, listeners and styles', () => {
    const violations = findLogic(readFileSync(join(fixtures, 'WithLogic.vue.txt'), 'utf8'))
    expect(violations).toEqual(expect.arrayContaining([
      'imports "ref" from vue',
      'imports "onMounted" from vue',
      'uses document',
      'listens to an event on <button>',
      'has a <style> block (styles belong to @so-css/core)',
    ]))
  })

  it('accepts props, slots, ids and type imports', () => {
    expect(findLogic(readFileSync(join(fixtures, 'Pure.vue.txt'), 'utf8'))).toEqual([])
  })

  it.each(vueFiles(componentsDir).map(file => [
    file.slice(componentsDir.length + 1),
    file,
  ]))('%s contains no logic', (_, file) => {
    expect(findLogic(readFileSync(file, 'utf8'), file)).toEqual([])
  })
})
