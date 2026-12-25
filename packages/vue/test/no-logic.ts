/**
 * Detects JavaScript logic in so-css Vue adapters (design decision D1).
 *
 * An adapter may only declare props, use slots and generate ids. Anything that
 * holds state, reacts to changes, runs lifecycle code, touches the DOM or
 * listens to events is reported.
 */
import type { ElementNode, RootNode, TemplateChildNode } from '@vue/compiler-sfc'
import { parse } from '@vue/compiler-sfc'

/** Template AST node types (`NodeTypes` is a const enum, not available at runtime). */
const ELEMENT = 1
const DIRECTIVE = 7

/** Runtime imports from `vue` an adapter may use. */
const ALLOWED_VUE_IMPORTS = new Set(['useId', 'useSlots'])

const FORBIDDEN_GLOBALS = /\b(?:document|window|globalThis|addEventListener|setTimeout|setInterval|requestAnimationFrame|fetch|MutationObserver|ResizeObserver|IntersectionObserver)\b/

export function findLogic(source: string, filename = 'component.vue'): string[] {
  const { descriptor, errors } = parse(source, { filename })
  if (errors.length) {
    return errors.map(error => `parse error: ${error.message}`)
  }
  const violations: string[] = []
  const script = [descriptor.script?.content, descriptor.scriptSetup?.content].filter(Boolean).join('\n')

  for (const [, specifiers] of script.matchAll(/import\s+\{([^}]*)\}\s+from\s+['"]vue['"]/g)) {
    for (const specifier of specifiers!.split(',').map(s => s.trim()).filter(Boolean)) {
      if (specifier.startsWith('type ')) {
        continue
      }
      const name = specifier.split(/\s+as\s+/)[0]!
      if (!ALLOWED_VUE_IMPORTS.has(name)) {
        violations.push(`imports "${name}" from vue`)
      }
    }
  }
  if (/import\s+(?!type\b)\w+\s*(?:,|from)\s*['"]vue['"]/.test(script) || /import\s+\*\s+as\s+\w+\s+from\s+['"]vue['"]/.test(script)) {
    violations.push('imports vue as a namespace or default')
  }
  const globals = script.match(FORBIDDEN_GLOBALS)
  if (globals) {
    violations.push(`uses ${globals[0]}`)
  }
  if (/\bdefineEmits\b/.test(script)) {
    violations.push('declares emits')
  }
  if (descriptor.styles.length) {
    violations.push('has a <style> block (styles belong to @so-css/core)')
  }
  if (descriptor.template?.ast) {
    walk(descriptor.template.ast as unknown as RootNode, violations)
  }
  return violations
}

function walk(node: RootNode | TemplateChildNode, violations: string[]): void {
  if (node.type === ELEMENT) {
    for (const prop of (node as ElementNode).props) {
      if (prop.type === DIRECTIVE && prop.name === 'on') {
        violations.push(`listens to an event on <${(node as ElementNode).tag}>`)
      }
    }
  }
  if ('children' in node && Array.isArray(node.children)) {
    for (const child of node.children) {
      walk(child as TemplateChildNode, violations)
    }
  }
}
