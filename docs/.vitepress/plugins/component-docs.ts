import type { Plugin } from 'vite'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { normalizePath } from 'vite'
import { renderDemo } from './render-demo.ts'

const DEMOS_DIR = normalizePath(resolve(import.meta.dirname, '../../demos'))
const STYLES_PATH = 'packages/core/src/styles/components'
const STYLES_DIR = resolve(import.meta.dirname, '../../..', STYLES_PATH)
const SOURCE_URL = `https://github.com/laruiss/so-css/blob/main/${STYLES_PATH}`

/** `accordion/basic` -> `DemoAccordionBasic` */
function componentName(src: string): string {
  return `Demo${src.split(/[/-]/).map(part => part[0]!.toUpperCase() + part.slice(1)).join('')}`
}

function requireFile(file: string): string {
  if (!existsSync(file)) {
    throw new Error(`[component-docs] File not found: ${file}`)
  }
  return file
}

interface DemoTag {
  /** Demo file, relative to the demos folder, without extension. */
  src: string
  /** Component whose source stylesheet is shown. */
  styles?: string
  /** Only the live demo, or only its code. Both by default. */
  part?: string
}

/** Reads a `<DemoBlock />` tag alone on its line. */
function parseTag(line: string): DemoTag | undefined {
  if (!line.startsWith('<DemoBlock')) {
    return undefined
  }
  const attributes = Object.fromEntries([
    ...line.matchAll(/ (src|styles|part)="([\w/-]+)"/g),
  ].map(([, name, value]) => [name, value]))
  const isValid = /^<DemoBlock(?: (?:src|styles|part)="[\w/-]+")+ \/>$/.test(line)
    && attributes.src
    && ['live', 'code', undefined].includes(attributes.part)
  if (!isValid) {
    throw new Error(`[component-docs] Invalid tag: ${line}`)
  }
  return attributes as unknown as DemoTag
}

function liveDemo(src: string): string {
  return `<div class="docs-demo" data-demo="${src}"><${componentName(src)} /></div>`
}

async function demoCode(file: string, component?: string): Promise<string> {
  const block = [
    '::: code-group',
    '',
    '```vue [Vue]',
    readFileSync(file, 'utf8').trim(),
    '```',
    '',
    '```html [HTML output]',
    await renderDemo(file),
    '```',
    '',
  ]
  if (!component) {
    return [...block, ':::'].join('\n')
  }
  const stylesheet = `${component}.css`
  requireFile(resolve(STYLES_DIR, stylesheet))
  return [
    ...block,
    `<<< @/../${STYLES_PATH}/${stylesheet} [CSS]`,
    '',
    ':::',
    '',
    `The CSS is the source of [${stylesheet}](${SOURCE_URL}/${stylesheet}). It relies on the [shared tokens](/guide/theming).`,
  ].join('\n')
}

export interface ExpandedPage {
  code: string
  /** Demo files used by the page. */
  demos: string[]
}

/**
 * Replaces each `<DemoBlock src="accordion/basic" />`, alone on its line, with
 * the live demo, its Vue code and its HTML. With `styles="so-accordion"`, the
 * source stylesheet of that component is shown too. With `part="live"` or
 * `part="code"`, only one half is shown, to place them apart.
 */
export async function expandPage(markdown: string): Promise<ExpandedPage> {
  const demos = new Map<string, string>()
  const lines = await Promise.all(markdown.split('\n').map(async (line) => {
    const tag = parseTag(line)
    if (!tag) {
      return line
    }
    const { src, styles, part } = tag
    const file = requireFile(`${DEMOS_DIR}/${src}.vue`)
    demos.set(src, file)
    const blocks = [
      part !== 'code' && liveDemo(src),
      part !== 'live' && await demoCode(file, styles),
    ]
    return blocks.filter(Boolean).join('\n\n')
  }))

  let code = lines.join('\n')
  if (demos.size > 0) {
    const imports = [...demos].map(([src, file]) => `import ${componentName(src)} from '${file}'`).join('\n')
    // A page can only have one setup script.
    const setup = /^<script setup[^>]*>$/m
    code = setup.test(code.split('\n```')[0]!)
      ? code.replace(setup, tag => `${tag}\n${imports}`)
      : `${code}\n\n<script setup>\n${imports}\n</script>\n`
  }
  return {
    code,
    demos: [
      ...demos.values(),
    ],
  }
}

/** Expands the demos of Markdown pages before VitePress reads them. */
export function componentDocs(): Plugin {
  /** Demo file -> pages showing it. */
  const pages = new Map<string, Set<string>>()

  return {
    name: 'so-css:component-docs',
    enforce: 'pre',
    transform: {
      filter: { id: /\.md$/ },
      async handler(markdown, id) {
        const { code, demos } = await expandPage(markdown)
        for (const demo of demos) {
          pages.set(demo, (pages.get(demo) ?? new Set()).add(id))
        }
        return demos.length > 0
          ? { code, map: null }
          : undefined
      },
    },
    // The code shown on a page is part of the page: update it along with the demo.
    hotUpdate: {
      // After the Vue plugin, which expects the modules of the demo file only.
      order: 'post',
      handler({ file, modules }) {
        const importers = [
          ...pages.get(normalizePath(file)) ?? [],
        ]
          .map(id => this.environment.moduleGraph.getModuleById(id))
          .filter(module => module !== undefined)
        if (importers.length > 0) {
          return [
            ...modules,
            ...importers,
          ]
        }
      },
    },
  }
}
