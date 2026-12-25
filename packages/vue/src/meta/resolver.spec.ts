import { describe, expect, it } from 'vitest'
import { soCssResolver, toComponentId } from './resolver'

describe('soCssResolver', () => {
  it('resolves a So* component from @so-css/vue', () => {
    expect(soCssResolver('SoReadableText')).toMatchObject({ name: 'SoReadableText', from: '@so-css/vue' })
  })

  it('adds the tokens and component stylesheets as side effects', () => {
    expect(soCssResolver('SoReadableText')?.sideEffects).toEqual([
      '@so-css/core/tokens.css',
      '@so-css/core/so-readable-text.css',
    ])
  })

  it.each(['Button', 'Sofa', 'VIcon', 'soDialog'])('does not resolve %s', (name) => {
    expect(soCssResolver(name)).toBeUndefined()
  })
})

describe('toComponentId', () => {
  it.each([
    ['SoToc', 'so-toc'],
    ['SoDialog', 'so-dialog'],
    ['SoShapeWrap', 'so-shape-wrap'],
  ])('maps %s to %s', (name, id) => {
    expect(toComponentId(name)).toBe(id)
  })
})
