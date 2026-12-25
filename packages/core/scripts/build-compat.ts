/**
 * Publishes the compatibility declarations.
 *
 * Every `src/compat/so-*.json` file is validated against the schema, copied to
 * `dist/compat/`, and gathered in a `dist/compat/index.js` module (with its
 * type declarations) keyed by component id.
 */
import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import process from 'node:process'
import Ajv from 'ajv/dist/2020.js'

const root = resolve(import.meta.dirname, '..')

export async function readDeclarations(srcDir: string): Promise<Record<string, unknown>> {
  const schema = JSON.parse(await readFile(join(root, 'src/compat/schema.json'), 'utf8'))
  const validate = new Ajv({ allErrors: true }).compile(schema)
  const baseline = JSON.parse(await readFile(join(root, 'src/compat/baseline.json'), 'utf8'))
  const files = (await readdir(srcDir)).filter(f => /^so-.*\.json$/.test(f)).sort()
  const declarations: Record<string, unknown> = {}
  for (const file of files) {
    const declaration = JSON.parse(await readFile(join(srcDir, file), 'utf8'))
    // Validate the merged result: a component may rely on baseline features only.
    if (!validate({
      ...declaration,
      features: declaration.features.length ? declaration.features : baseline.features,
    })) {
      throw new Error(`${file}: ${new Ajv().errorsText(validate.errors)}`)
    }
    if (`${declaration.component}.json` !== file) {
      throw new Error(`${file}: component id "${declaration.component}" does not match the file name`)
    }
    // Features shared by every component come first, then the component's own.
    const ownIds = new Set(declaration.features.map((feature: { id: string }) => feature.id))
    declaration.features = [
      ...baseline.features.filter((feature: { id: string }) => !ownIds.has(feature.id)),
      ...declaration.features,
    ]
    declarations[declaration.component] = declaration
  }
  return declarations
}

const typesSource = `${await readFile(join(root, 'src/compat/types.ts'), 'utf8')}
export declare const declarations: Record<string, CompatDeclaration>
export default declarations
`.replace(/export const ENGINES: readonly Engine\[\] = .*/, 'export declare const ENGINES: readonly Engine[]')

export async function buildCompat(srcDir: string, outDir: string): Promise<void> {
  const declarations = await readDeclarations(srcDir)
  await mkdir(outDir, { recursive: true })
  for (const [id, declaration] of Object.entries(declarations)) {
    await writeFile(join(outDir, `${id}.json`), `${JSON.stringify(declaration, null, 2)}\n`)
  }
  await copyFile(join(root, 'src/compat/schema.json'), join(outDir, 'schema.json'))
  await writeFile(join(outDir, 'index.js'), [
    `export const ENGINES = ['chromium', 'gecko', 'webkit']`,
    `export const declarations = ${JSON.stringify(declarations, null, 2)}`,
    'export default declarations',
    '',
  ].join('\n'))
  await writeFile(join(outDir, 'index.d.ts'), typesSource)
}

if (process.argv[1] === import.meta.filename) {
  await buildCompat(join(root, 'src/compat'), join(root, 'dist/compat'))
}
