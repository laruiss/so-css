// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { expandPage } from './component-docs.ts'
import { renderDemo } from './render-demo.ts'

const accordion = resolve(import.meta.dirname, '../../demos/accordion/basic.vue')

describe('renderDemo', () => {
  it('renders the indented markup of the demo, without framework comments', async () => {
    const html = await renderDemo(accordion)
    expect(html).toMatch(/^<details class="so-accordion" open>\n {2}<summary class="so-accordion__header">/)
    expect(html).not.toContain('<!--')
  })

  it('adds no space around inline elements', async () => {
    expect(await renderDemo(accordion)).toContain('the same <code>name</code>.')
  })
})

describe('component pages', () => {
  const root = resolve(import.meta.dirname, '../../..')
  const components = readdirSync(resolve(root, 'packages/core/src/styles/components'))
    .map(file => file.replace('.css', ''))

  it.each(components)('%s shows its demos with their code, their HTML and its stylesheet', async (component) => {
    const page = readFileSync(resolve(root, `docs/components/${component.replace('so-', '')}.md`), 'utf8')
    const { code } = await expandPage(page)
    expect(code).toContain('class="docs-demo"')
    const html = [
      ...code.matchAll(/```html \[HTML output\]\n(.*?)\n```/gs),
    ].map(match => match[1])
    expect(html.length).toBeGreaterThan(0)
    expect(code.split(`/${component}.css [CSS]`).length - 1, 'every demo has a CSS tab').toBe(html.length)
    for (const output of html) {
      expect(output).toMatch(new RegExp(`class="${component}["_ ]`))
      expect(output).not.toMatch(/<!--|<\/\w+$/m)
    }
  })
})

describe('expandPage', () => {
  it('shows a demo with its code and its HTML', async () => {
    const { code, demos } = await expandPage('# Title\n\n<DemoBlock src="accordion/basic" />\n')
    expect(demos).toHaveLength(1)
    expect(code).toContain('<DemoAccordionBasic />')
    expect(code).toContain('```vue [Vue]\n<script setup lang="ts">')
    expect(code).toContain('```html [HTML output]\n<details class="so-accordion" open>')
    expect(code).toMatch(/<script setup>\nimport DemoAccordionBasic from '.*\/demos\/accordion\/basic\.vue'\n<\/script>/)
  })

  it('imports the demo in the setup script of the page, not in the code shown', async () => {
    const { code } = await expandPage('<script setup>\nconst a = 1\n</script>\n\n<DemoBlock src="accordion/basic" />\n')
    expect(code).toMatch(/^<script setup>\nimport DemoAccordionBasic from .*\nconst a = 1\n<\/script>/)
    expect(code.match(/^import DemoAccordionBasic/gm)).toHaveLength(1)
  })

  it('includes the source stylesheet of a component on request', async () => {
    const { code } = await expandPage('<DemoBlock src="accordion/basic" styles="so-accordion" />')
    expect(code).toContain('<<< @/../packages/core/src/styles/components/so-accordion.css [CSS]')
  })

  it('names the missing file of an unknown demo or component', async () => {
    await expect(expandPage('<DemoBlock src="accordion/nope" />')).rejects.toThrow('demos/accordion/nope.vue')
    await expect(expandPage('<DemoBlock src="accordion/basic" styles="so-nope" />')).rejects.toThrow('so-nope.css')
  })

  it('can show the live demo and its code apart', async () => {
    const live = await expandPage('<DemoBlock src="accordion/basic" part="live" />')
    expect(live.code).toContain('<DemoAccordionBasic />')
    expect(live.code).not.toContain('code-group')
    const code = await expandPage('<DemoBlock src="accordion/basic" part="code" />')
    expect(code.code).not.toContain('<DemoAccordionBasic />')
    expect(code.code).toContain('code-group')
  })

  it('rejects a tag it does not understand', async () => {
    await expect(expandPage('<DemoBlock source="accordion/basic" />')).rejects.toThrow('Invalid tag')
    await expect(expandPage('<DemoBlock src="accordion/basic" part="html" />')).rejects.toThrow('Invalid tag')
  })

  it('leaves other pages untouched', async () => {
    const page = '# Title\n\nUse `<DemoBlock src="accordion/basic" />` here.\n'
    expect(await expandPage(page)).toEqual({ code: page, demos: [] })
  })
})
