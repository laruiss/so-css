import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import Ajv from 'ajv/dist/2020.js'
import { describe, expect, it } from 'vitest'

const schema = JSON.parse(readFileSync(resolve(import.meta.dirname, '../src/compat/schema.json'), 'utf8'))
const validate = new Ajv({ allErrors: true }).compile(schema)

const valid = {
  component: 'so-example',
  features: [
    {
      id: 'grid',
      name: 'CSS grid',
      supports: '(display: grid)',
      bcd: ['css.properties.display.grid'],
    },
  ],
  engines: { chromium: '57', gecko: '52', webkit: '10.1' },
}

describe('compatibility declaration schema', () => {
  it('accepts a complete declaration', () => {
    expect(validate(valid), JSON.stringify(validate.errors)).toBe(true)
  })

  it('accepts an engine marked as unsupported', () => {
    expect(validate({
      ...valid,
      engines: { ...valid.engines, gecko: false },
    })).toBe(true)
  })

  it('rejects a declaration missing an engine', () => {
    const { webkit: _, ...engines } = valid.engines
    expect(validate({ ...valid, engines })).toBe(false)
  })

  it('rejects an engine support that is neither a version nor false', () => {
    expect(validate({
      ...valid,
      engines: { ...valid.engines, gecko: 'yes' },
    })).toBe(false)
  })

  it('rejects a declaration without features', () => {
    expect(validate({ ...valid, features: [] })).toBe(false)
  })
})
