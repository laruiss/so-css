/** Engines so-css components are declared and tested against. */
export type Engine = 'chromium' | 'gecko' | 'webkit'

/** A minimum stable version (for example "135" or "26.2"), or false when unsupported. */
export type EngineSupport = string | false

export interface CompatFeature {
  /** MDN browser-compat-data keys backing the feature. */
  bcd: string[]
  /** Kebab-case feature id. */
  id: string
  /** Human-readable feature name. */
  name: string
  /** CSS `@supports` condition that is true when the feature is available. */
  supports: string
  /** True when `supports` tests a feature shipped alongside one that CSS cannot detect. */
  proxy?: boolean
  notes?: string
}

/** Cosmetic feature some supported engines lack; it does not restrict support. */
export interface CompatEnhancement {
  id: string
  name: string
  supports: string
  /** MDN browser-compat-data keys. */
  bcd: string[]
  engines: Record<Engine, EngineSupport>
  notes?: string
}

export interface CompatDeclaration {
  /** Component id, matching its class name (for example `so-dialog`). */
  component: string
  features: CompatFeature[]
  enhancements?: CompatEnhancement[]
  engines: Record<Engine, EngineSupport>
}

export const ENGINES: readonly Engine[] = ['chromium', 'gecko', 'webkit']
