import type { Plugin } from 'vite'
import type { Component } from 'vue'
import vue from '@vitejs/plugin-vue'
import { renderToString } from '@vue/server-renderer'
import { format } from 'prettier'
import { runnerImport } from 'vite'
import { createSSRApp } from 'vue'

/** Fits the content column of the site, without horizontal scrolling. */
const PRINT_WIDTH = 68

/** Text next to an element, as in `the same <code>name</code>.` */
const MIXED_CONTENT = /[^\s>]\s*<\w|<\/[\w-]+>\s*[^\s<]/

/** The styles of a demo do not change its HTML, and Vite cannot load them here. */
const ignoreStyles: Plugin = {
  name: 'so-css:ignore-demo-styles',
  enforce: 'pre',
  resolveId: id => /[?&]type=style\b/.test(id)
    ? '\0demo-styles'
    : undefined,
  load: id => id === '\0demo-styles'
    ? ''
    : undefined,
}

function formatHtml(html: string): Promise<string> {
  return format(html, {
    parser: 'html',
    printWidth: PRINT_WIDTH,
    // Keeping every space makes Prettier split closing tags (`</a\n>`): only do
    // it when an added space would be visible.
    htmlWhitespaceSensitivity: MIXED_CONTENT.test(html)
      ? 'css'
      : 'ignore',
  })
}

/** Renders a demo file to the HTML it produces, formatted for reading. */
export async function renderDemo(file: string): Promise<string> {
  const { module } = await runnerImport<{ default: Component }>(file, {
    configFile: false,
    logLevel: 'error',
    plugins: [
      ignoreStyles,
      vue(),
    ],
  })
  const html = await renderToString(createSSRApp(module.default))
  const markup = html
    // Vue marks slots and fragments with comments, for hydration only.
    .replace(/<!--.*?-->/gs, '')
    .replaceAll(' style=""', '')
    // Attributes use double quotes, so apostrophes need no escaping.
    .replaceAll('&#39;', '\'')
    // An empty alternative text is meaningful: write it in full.
    .replace(/(<img\b[^>]* alt)(?=[\s>])/g, '$1=""')
  return (await formatHtml(markup)).trim()
}
