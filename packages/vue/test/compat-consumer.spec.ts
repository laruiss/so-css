import { describe, expect, it } from 'vitest'

describe('@so-css/core/compat from a consumer package', () => {
  it('exposes the declarations and the engine list', async () => {
    const compat = await import('@so-css/core/compat')
    expect(compat.ENGINES).toEqual(['chromium', 'gecko', 'webkit'])
    expect(compat.declarations).toBeTypeOf('object')
    for (const declaration of Object.values(compat.declarations)) {
      expect(declaration.features.length).toBeGreaterThan(0)
      expect(Object.keys(declaration.engines).sort()).toEqual(['chromium', 'gecko', 'webkit'])
    }
  })
})
