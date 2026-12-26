import { resolve } from 'node:path'
import bcdData from '@mdn/browser-compat-data'
import { describe, expect, it } from 'vitest'
import { readDeclarations } from '../scripts/build-compat.ts'

const bcd: any = bcdData

type Engine = 'chromium' | 'gecko' | 'webkit'
const BROWSERS: Record<Engine, string> = { chromium: 'chrome', gecko: 'firefox', webkit: 'safari' }

/** First stable (previews excluded), unflagged version of `key` in `browser` per MDN data, or false. */
function versionAdded(key: string, browser: string): string | false {
  const node = key.split('.').reduce((n, k) => n?.[k], bcd)
  if (!node?.__compat) {
    throw new Error(`Unknown browser-compat-data key: ${key}`)
  }
  const entries = [node.__compat.support[browser]].flat()
  const entry = entries.find((e: { flags?: unknown, version_added: unknown }) => !e.flags && typeof e.version_added === 'string' && e.version_added !== 'preview')
  return entry
    ? String(entry.version_added).replace(/^≤/, '')
    : false
}

function compare(a: string, b: string): number {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0)
    if (diff)
      return diff
  }
  return 0
}

/** Engine support implied by a list of features: the latest version any of them needs. */
export function requiredVersion(keys: string[], engine: Engine): string | false {
  let required = '0'
  for (const key of keys) {
    const version = versionAdded(key, BROWSERS[engine])
    if (version === false)
      return false
    if (compare(version, required) > 0)
      required = version
  }
  return required
}

describe('compatibility declarations against MDN data', async () => {
  const declarations = Object.values(await readDeclarations(resolve(import.meta.dirname, '../src/compat'))) as Array<{
    component: string
    features: Array<{ bcd: string[] }>
    enhancements?: Array<{ id: string, bcd: string[], engines: Record<Engine, string | false> }>
    engines: Record<Engine, string | false>
  }>

  it('computes the required version of a feature set', () => {
    expect(requiredVersion(['css.properties.scroll-target-group'], 'gecko')).toBe(false)
    expect(requiredVersion(['css.properties.interpolate-size'], 'webkit')).toBe(false)
    expect(requiredVersion(['css.at-rules.layer', 'css.at-rules.scope'], 'chromium')).toBe('118')
  })

  it.each(declarations.map(d => [d.component, d]))('%s declares the engine versions its features require', (_, declaration) => {
    const keys = declaration.features.flatMap(feature => feature.bcd)
    for (const engine of Object.keys(BROWSERS) as Engine[]) {
      expect(declaration.engines[engine], `${declaration.component} on ${engine}`).toBe(requiredVersion(keys, engine))
    }
  })

  it.each(declarations.map(d => [d.component, d]))('%s declares the engine versions of its enhancements', (_, declaration) => {
    for (const enhancement of declaration.enhancements ?? []) {
      for (const engine of Object.keys(BROWSERS) as Engine[]) {
        expect(enhancement.engines[engine], `${enhancement.id} on ${engine}`).toBe(requiredVersion(enhancement.bcd, engine))
      }
    }
  })
})
