import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = resolve(import.meta.dirname, '../..')
const read = (file: string) => JSON.parse(readFileSync(resolve(root, file), 'utf8'))

const config = read('release-please-config.json')
const manifest = read('.release-please-manifest.json')

describe('release-please configuration', () => {
  it('links the versions of every published package', () => {
    const linked = config.plugins.find((plugin: { type: string }) => plugin.type === 'linked-versions')
    const components = Object.values(config.packages).map(pkg => (pkg as { component: string }).component)
    expect(linked.components.sort()).toEqual(components.sort())
    expect(new Set(Object.values(manifest)).size).toBe(1)
  })

  it('tracks every package of the manifest, at its package.json version', () => {
    expect(Object.keys(manifest).sort()).toEqual(Object.keys(config.packages).sort())
    for (const [path, version] of Object.entries(manifest)) {
      expect(read(`${path}/package.json`).version).toBe(version)
    }
  })
})
