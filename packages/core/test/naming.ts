/**
 * Checks that a stylesheet only exposes so- prefixed names: classes,
 * custom properties and cascade layers.
 */
export function namingViolations(css: string): string[] {
  // Strings and url() contents are not names.
  const code = css.replace(/(["'])(?:\\.|(?!\1).)*\1/g, '""').replace(/url\([^)]*\)/g, 'url()')
  const violations = new Set<string>()
  // Layer names contain dots too: check classes outside @layer preludes.
  const selectors = code.replace(/@layer\s[^{;]+/g, '@layer')
  for (const [, name] of selectors.matchAll(/\.(-?[a-z_][\w-]*)/gi)) {
    if (!name!.startsWith('so-') && !/^\d/.test(name!)) {
      violations.add(`class .${name}`)
    }
  }
  for (const [, name] of code.matchAll(/(?<![\w-])--([\w-]+)/g)) {
    if (!name!.startsWith('so-')) {
      violations.add(`custom property --${name}`)
    }
  }
  for (const [, list] of code.matchAll(/@layer\s+([^{;]+)/g)) {
    for (const layer of list!.split(',').map(l => l.trim())) {
      if (!/^so\.[a-z-]+$/.test(layer)) {
        violations.add(`layer ${layer}`)
      }
    }
  }
  return [...violations]
}
