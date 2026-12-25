import type { CompatDeclaration, Engine } from '@so-css/core/compat'

export const ENGINE_LABELS: Record<Engine, string> = {
  chromium: 'Chromium (Chrome, Edge)',
  gecko: 'Gecko (Firefox)',
  webkit: 'WebKit (Safari)',
}

/** CSS-safe attribute value. */
function attr(value: string): string {
  return value.replace(/["\\]/g, '\\$&')
}

/**
 * Stylesheet that reveals the warning of `declaration` and each missing feature
 * line, using feature queries only, so it works with JavaScript disabled.
 */
export function warningCss(declaration: CompatDeclaration): string {
  const scope = `.compat-warning[data-component="${attr(declaration.component)}"]`
  return declaration.features.map(feature => `@supports not (${feature.supports}) {
  ${scope} { display: block; }
  ${scope} [data-feature="${attr(feature.id)}"] { display: list-item; }
}`).join('\n')
}
