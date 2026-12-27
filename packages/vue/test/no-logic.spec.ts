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

  it('accepts a model bound to a native form field', () => {
    expect(findLogic(readFileSync(join(fixtures, 'Field.vue.txt'), 'utf8'))).toEqual([])
  })

  it('accepts a field rendered without its model when no binding was passed', () => {
    expect(findLogic(readFileSync(join(fixtures, 'OptionalField.vue.txt'), 'utf8'))).toEqual([])
  })

  it.each([
    ['chooses a field from its value', `const model = defineModel<string>()`, `<select v-if="model" v-model="model" /><select v-else />`],
    ['compares it outside an option', `const model = defineModel<string>()`, `<div><select v-model="model" /><p :hidden="option.value === model" /></div>`],
    ['uses the chosen option for its appearance', `const model = defineModel<string>()`, `<select v-model="model"><option :class="{ chosen: option.value === model }" /></select>`],
    ['reads its value from the instance', `const model = defineModel<string>()`, `<select v-if="$.vnode.props.modelValue" v-model="model" /><select v-else />`],
    ['reads it in the template', `const model = defineModel<string>()`, `<div><textarea v-model="model" /> {{ model.length }}</div>`],
    ['uses it in the script', `const model = defineModel<string>()\nconst size = model.value.length`, `<textarea v-model="model" />`],
    ['transforms it on the way', `const model = defineModel<string>()`, `<textarea v-model.trim="model" />`],
    ['binds it to a component', `const model = defineModel<string>()`, `<OtherField v-model="model" />`],
    ['never binds it', `defineModel<boolean>('open')`, `<div />`],
  ])('reports a model when the adapter %s', (_, script, template) => {
    expect(findLogic(`<script setup lang="ts">\n${script}\n</script>\n<template>${template}</template>`)).not.toEqual([])
  })

  it.each(vueFiles(componentsDir).map(file => [
    file.slice(componentsDir.length + 1),
    file,
  ]))('%s contains no logic', (_, file) => {
    expect(findLogic(readFileSync(file, 'utf8'), file)).toEqual([])
  })
})
