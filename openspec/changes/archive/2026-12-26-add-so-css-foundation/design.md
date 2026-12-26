# Design

## Context

Empty repository (only OpenSpec is initialized). Motivation and scope are in `proposal.md`. Tooling is modeled on the existing `vue-dsfr` library (ESM Vite library, exports map, `vue-tsc` for declarations, Vitest, `@antfu/eslint-config`), with the deviations justified below.

Two founding principles, agreed beforehand, shape everything else:

- **"Pure" stance**: a component contains no JS logic.
- **"Cutting-edge" policy**: a platform feature may be used as soon as at least one stable engine ships it.

## Goals / Non-Goals

**Goals:**

- CSS that works without a framework and remains the single source of behavior.
- Framework adapters thin enough that adding one (Svelte, React) amounts to rewriting a template.
- Users can override styles without `!important` or specificity wars.
- Browser compatibility that is explicit, verifiable and tested.

**Non-Goals:**

- No fallback (JS or CSS) for browsers that do not support a feature: the component does "what it can" there.
- No controlled components (open/closed state driven by a reactive prop).
- No automatic multi-framework code generation (Mitosis or similar).
- No Storybook.

## Decisions

### D1. Zero JS logic in components

A Vue component only uses `defineProps`, slots, `useId()` and, when needed, a `defineModel` passed straight through to a native form element. Excluded: internal `ref`/`reactive`, `watch`, lifecycle hooks, DOM calls (`showModal()`, `focus()`), observers.

- **Consequence**: components are **uncontrolled**. State (open, current section...) belongs to the DOM, and the parent acts declaratively (`commandfor`/`command`, `popovertarget`, `<details name>`).
- **Rejected alternatives**: progressive enhancement (optional JS) and pragmatism (JS when needed). Both dilute the project's identity and bring back the focus and positioning bugs we aim to eliminate.

### D2. Support policy: one stable engine is enough

A feature is allowed as soon as one stable engine (Chromium, Gecko or WebKit) ships it. Each component declares its required engines (see D6).

- **Exception: engine-limited enhancements.** A purely cosmetic effect (for example the dialog exit animation, which needs `overlay`, Chromium only) may use a feature some supported engines lack, as long as everything else works identically without it. It is declared as an enhancement and does not restrict the component's support. No code path depends on its presence: the browser simply ignores what it does not know. This avoids declaring a whole component Chromium-only for an animation.
- **Rejected alternatives**: Chromium only (loses features where Firefox and Safari lead, such as `contrast-color()` or, historically, subgrid); tiered graceful degradation (design and testing cost per component out of proportion for a showcase project); strict Baseline (empties the project of its point).

### D3. Architecture: contract, CSS core, adapters

```text
  markup contract (specs)  -->  @so-css/core (CSS, tokens, metadata)
                                     |
                      +--------------+---------------+
                      v              v               v
                @so-css/vue    (@so-css/svelte)  (@so-css/react)
```

- Each component's spec describes its **markup contract**: HTML structure, `so-*` classes, `data-*` attributes, `--so-*` custom properties, native attributes. The contract does not depend on any framework.
- `@so-css/core` holds one CSS file per component, plus tokens and metadata. It is usable in plain HTML.
- `@so-css/vue` only contains templates that render this markup. **No `<style>` in SFCs** and **no `v-bind()` in CSS**: these mechanisms are Vue-specific and would break portability to Svelte and React.
- pnpm monorepo: `packages/core`, `packages/vue`, `docs/` (VitePress), `openspec/`.
- **Rejected alternative**: styles inside SFCs (`<style scoped>`). More idiomatic in Vue, but not portable, and the `data-v-*` attributes raise specificity and make overriding harder.

### D4. Theming

- **Layers**: `@layer so.reset, so.tokens, so.components;`. Any user CSS outside a layer wins, whatever its specificity.
- **Two-level tokens**: global tokens (`--so-seed`, `--so-accent`, `--so-surface`, `--so-radius`...) and component tokens that default to them (`--so-dialog-bg: var(--so-surface)`). Users can override globally or in a targeted way.
- **Palette derived** from a seed color `--so-seed` (in `oklch`) through relative color syntax and `color-mix()`. Text on accent uses `contrast-color()`.
- **Light/dark schemes** via `light-dark()` and `color-scheme`, with no class and no JS state. A subtree can force its scheme (`color-scheme: dark`).
- **Encapsulation** via `@scope (.so-<component>)` rather than hashed selectors.
- **`@property`** for tokens that must be typed or animatable.
- **Rejected alternative**: a preprocessor (Sass) and compiled tokens, now that the platform covers the need at runtime.

### D5. From props to CSS

- **Finite variants**: `data-*` attributes (`data-variant="danger"`). They are readable in the DOM and users can target them.
- **Free values**: inline custom properties (`style="--so-gap: 2rem"`).
- Both are expressed identically in every framework.
- **Rejected alternatives**: `v-bind()` in CSS (Vue-specific, hashed names users cannot target); typed `attr()` (appealing but Chromium-only, to be reconsidered per component).

### D6. Compatibility metadata

Each component declares, in `@so-css/core`, a structured data file (JSON) listing the platform features it requires, the engine-limited enhancements it uses (D2), and the required engines with their minimum versions. Each feature references its MDN browser-compat-data keys, and a test checks the declared versions against that data. Features shared by every component (layers, `@scope`, `light-dark()`, relative colors, `@property`) are kept in a baseline merged into each published declaration. This data feeds:

- the docs (a compatibility table per component);
- a demo warning **in pure CSS** (`@supports`), consistent with D1;
- the browser test configuration (D8), where each component is only tested on its declared engines.

### D7. Tooling and versions

Taken from `vue-dsfr`: Vite library mode (ESM only), exports map with types and a subpath for the CSS, `vue` as a peerDependency, `vue-tsc --emitDeclarationOnly`, publint, `@antfu/eslint-config`, conventional commits enforced by commitlint, one folder per component (`X.vue`, `X.types.ts`, `X.spec.ts`, docs).

Deviations:

- **TypeScript `~6.0.x`, not 7.1.** The published `typescript@7` no longer exposes the classic JS API, and `lib/tsc.js` is just a launcher for the native binary. `vue-tsc` 3.4 patches the JS source of `tsc` to support `.vue` files, so it could not generate declarations. To be reassessed once Volar and vue-tsc support TS 7.
- **Lightning CSS without syntax lowering.** `vue-dsfr` targets `>= 0.25%` through browserslist, which would rewrite nesting, `oklch()`, `light-dark()`, etc. Here: minification at most, with "latest versions" targets.
- **No `vue-router` and no `focus-trap`** (D1).
- **Named exports only, no global `install()` plugin.** Consistent with tree-shaking and minimalism.
- **`unplugin-vue-components` integration**: `@so-css/vue` exposes a `./meta` subpath (same pattern as `vue-dsfr`) with a `soCssResolver`. For any name starting with `So`, it returns the component from `@so-css/vue` and, through `sideEffects`, the required CSS files from `@so-css/core` (tokens + component CSS). Only the CSS of the components actually used ends up in the bundle. Without the plugin, users import an aggregated stylesheet (`@so-css/core/all.css`) or the per-component files by hand.
- **No `unplugin-auto-import` preset for now**: D1 excludes composables, so there is nothing to auto-import. It will be added to the `./meta` subpath when an exported function justifies it.
- **VitePress only** for docs and demos, no Storybook.
- **English everywhere**: docs, code comments, commit messages and release notes (unlike `vue-dsfr`, whose release note sections are in French).

### D9. Releases with release-please

- **release-please instead of semantic-release.** Every push to `main` updates a Release PR (version bump + CHANGELOG). Merging it creates the tags and GitHub Releases. Releases thus happen when the maintainer decides, after reviewing the changelog, rather than on every `feat`/`fix` push.
- **Manifest configuration** for the monorepo: `release-please-config.json` (one entry per package) and `.release-please-manifest.json` (current versions), run by `googleapis/release-please-action` in GitHub Actions.
- **Linked versions** (`linked-versions` plugin): `@so-css/core` and `@so-css/vue` always share the same version. The markup contract is shared, so a contract change touches core CSS and adapters together; versioning them as one thing reflects that, and it will stay simple when Svelte and React adapters join. The `node-workspace` plugin keeps the internal dependency of `vue` on `core` in sync.
- **npm publishing is a separate workflow step**, since release-please does not publish: when the action reports releases created, the workflow runs `pnpm publish` for the released packages, using **npm trusted publishing (OIDC) with provenance** rather than a stored `NPM_TOKEN`.
- **Rejected alternatives**: semantic-release (publishes on every qualifying push, no review step); independent versions (avoids empty bumps, but requires a core/adapter compatibility matrix).

### D8. Tests

- **Unit tests** (Vitest, jsdom): each adapter renders exactly the contract markup for a given set of props.
- **Behavior tests** (Vitest browser mode, Playwright) on `chromium`, `firefox` and `webkit`, filtered by the declared engines (D6). They can target the contract in plain HTML, which makes them reusable by future adapters.
- **Continuous integration** (`.github/workflows/test.yml`), on every pull request and every push to `main`: lint, build, type checks, publint, all Vitest projects and the docs build. The build runs before the type checks and tests, which resolve `@so-css/*` through the built packages.
- **Releases wait for the tests** (D9): `release.yml` calls `test.yml` as a reusable workflow on every push to `main`, and its release and publishing jobs only run if it succeeds. `test.yml` itself is only triggered by pull requests, so that a push to `main` does not run the tests twice.

## Risks / Trade-offs

- [Playwright's WebKit is not identical to stable Safari] → for Safari-only features, document a manual check in the component's docs.
- [`:target-current` is a visual state: `aria-current` is probably not updated, and without JS it cannot be synced] → check what the accessibility tree exposes while implementing `SoToc`, and document the limitation.
- [`shape-outside: url()` silently falls back to the rectangle when the image is not same-origin or CORS-enabled] → warn prominently in the docs and offer geometric shapes that need no image.
- [Uncontrolled components: a culture shock for Vue users used to `v-model:open`] → a dedicated docs page on the "state belongs to the DOM" mental model.
- [Recent features may change, be renamed or be removed (`scroll-target-group`, `contrast-color()`...)] → the D6 metadata makes the impact visible, and each component is isolated.
- [`mix-blend-mode: difference` gives near-zero contrast on mid-luminance backgrounds] → `SoReadableText` also offers a `contrast-color()` variant for known backgrounds and documents the case.
- [JSX typing of `commandfor` and `popovertarget` is uncertain for a future React adapter] → to be handled in the change that adds React.
- [release-please's `node-workspace` plugin may mishandle pnpm's `workspace:` protocol] → verify during setup; if needed, let pnpm rewrite `workspace:` specifiers at publish time and exclude them from the plugin.
- [Linked versions produce "empty" releases of a package whose content did not change] → accepted; the changelog makes it clear which package actually changed.
- [GitHub does not trigger workflows on a Release PR created with the default token, so it may show no test check] → accepted; the tests run after the merge, before any tag, GitHub Release or npm publication.

## Open Questions

- Exact engine support for `contrast-color()`, `scroll-target-group`/`:target-current`, `@scope` and typed `attr()` at implementation time. This only fills in the D6 metadata, since policy D2 allows these features as soon as one engine ships them.
- Availability of the `so-css` npm organization.
