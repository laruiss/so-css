/**
 * Builds the core stylesheets.
 *
 * Every entry is bundled (its `@import`s are inlined) and minified with
 * Lightning CSS. No `targets` are given on purpose: so-css relies on modern
 * syntax and must never be lowered for older browsers.
 */
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import { basename, dirname, join, resolve } from 'node:path'
import process from 'node:process'
import { bundle } from 'lightningcss'

const root = resolve(import.meta.dirname, '..')
const stylesDir = join(root, 'src', 'styles')
const distDir = join(root, 'dist')

export async function listEntries(): Promise<string[]> {
  const components = await readdir(join(stylesDir, 'components')).catch(() => [])
  return [
    join(stylesDir, 'tokens.css'),
    join(stylesDir, 'all.css'),
    ...components.filter(f => f.endsWith('.css')).map(f => join(stylesDir, 'components', f)),
  ]
}

/** Recent selectors Lightning CSS does not know yet. They are kept as written. */
const KNOWN_SELECTORS = ['target-current']

export function buildFile(filename: string): string {
  const { code, warnings } = bundle({ filename, minify: true })
  const relevant = warnings.filter(warning => !KNOWN_SELECTORS.some(name => warning.message.includes(`'${name}' is not recognized`)))
  for (const warning of relevant) {
    console.warn(`${filename}: ${warning.message}`)
  }
  return code.toString()
}

async function main(): Promise<void> {
  await mkdir(distDir, { recursive: true })
  for (const entry of await listEntries()) {
    const out = join(distDir, basename(entry))
    await mkdir(dirname(out), { recursive: true })
    await writeFile(out, buildFile(entry))
  }
}

if (process.argv[1] === import.meta.filename) {
  await main()
}
