/**
 * Result shape expected by `unplugin-vue-components` resolvers.
 * Declared locally so the package does not depend on the plugin.
 */
export interface ResolvedComponent {
  name: string
  from: string
  sideEffects: string[]
}

/** Components styled by the stylesheet of the component they belong to. */
const PARTS: Record<string, string> = {
  SoCarouselSlide: 'SoCarousel',
}

/** `SoReadableText` -> `so-readable-text` */
export function toComponentId(name: string): string {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
}

/**
 * Resolver for `unplugin-vue-components`.
 *
 * Resolves every `So*` component from `@so-css/vue` and adds the tokens and
 * component stylesheets as side effects, so only the CSS of the components
 * actually used ends up in the bundle.
 *
 * @example
 * Components({ resolvers: [soCssResolver] })
 */
export function soCssResolver(name: string): ResolvedComponent | undefined {
  if (!/^So[A-Z]/.test(name)) {
    return undefined
  }
  return {
    name,
    from: '@so-css/vue',
    sideEffects: ['@so-css/core/tokens.css', `@so-css/core/${toComponentId(PARTS[name] ?? name)}.css`],
  }
}
