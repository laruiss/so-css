import { mkdir, mkdtemp, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildCompat, readDeclarations } from '../scripts/build-compat.ts'

const fixtures = resolve(import.meta.dirname, 'fixtures/compat')

describe('compatibility declarations build', () => {
  it('validates every published declaration', async () => {
    await expect(readDeclarations(resolve(import.meta.dirname, '../src/compat'))).resolves.toBeTypeOf('object')
  })

  it('publishes declarations readable by consumers', async () => {
    const tmp = resolve(import.meta.dirname, '.tmp')
    await mkdir(tmp, { recursive: true })
    const out = await mkdtemp(resolve(tmp, 'compat-'))
    await buildCompat(fixtures, out)
    const { declarations, ENGINES } = await import(/* @vite-ignore */ join(out, 'index.js'))
    expect(ENGINES).toEqual(['chromium', 'gecko', 'webkit'])
    const fixture = declarations['so-fixture-chromium-only']
    expect(fixture.features.map((f: { id: string }) => f.id)).toEqual(expect.arrayContaining(['scope', 'light-dark', 'unknown-feature']))
    expect(fixture.engines).toEqual({ chromium: '140', gecko: false, webkit: false })
    const json = JSON.parse(await readFile(join(out, 'so-fixture-everywhere.json'), 'utf8'))
    expect(json.engines.webkit).toBe('10.1')
    await expect(readFile(join(out, 'index.d.ts'), 'utf8')).resolves.toContain('CompatDeclaration')
  })
})
