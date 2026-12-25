/**
 * Maps compatibility declarations to per-engine test exclusions.
 *
 * Browser test files are named after the component they test
 * (`so-dialog.browser.spec.ts`, `so-dialog.focus.browser.spec.ts`...). A file
 * only runs on the engines its component declares as supported.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

export type VitestEngine = 'chromium' | 'firefox' | 'webkit'

const ENGINE_KEYS: Record<VitestEngine, 'chromium' | 'gecko' | 'webkit'> = {
  chromium: 'chromium',
  firefox: 'gecko',
  webkit: 'webkit',
}

const root = resolve(import.meta.dirname, '..')

export const COMPAT_DIRS = [
  join(root, 'packages/core/src/compat'),
  join(root, 'packages/core/test/fixtures/compat'),
]

interface Declaration {
  component: string
  engines: Record<'chromium' | 'gecko' | 'webkit', string | false>
}

export function readDeclarations(dirs = COMPAT_DIRS): Declaration[] {
  return dirs.flatMap(dir => readdirSync(dir)
    .filter(file => /^so-.*\.json$/.test(file))
    .map(file => JSON.parse(readFileSync(join(dir, file), 'utf8')) as Declaration))
}

/** Globs of browser test files that must not run on `engine`. */
export function excludedFor(engine: VitestEngine, declarations = readDeclarations()): string[] {
  return declarations
    .filter(declaration => declaration.engines[ENGINE_KEYS[engine]] === false)
    .map(declaration => `**/${declaration.component}.*browser.spec.ts`)
}
