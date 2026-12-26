# Proposal

## Why

The web platform can now do natively, in CSS and HTML, much of what component libraries do in JavaScript: anchor positioning, the top layer, declarative dialogs, scroll-spy, automatic contrast, layout around shapes, and more. No Vue library takes this approach all the way. **so-css** is a showcase and a lab: components with no JS logic at all, whose behavior comes entirely from the platform and works before any hydration.

## What Changes

- Create an `so-css` pnpm monorepo with two packages:
  - `@so-css/core`: standalone CSS per component, theme tokens, browser compatibility metadata. Usable in plain HTML, without any framework.
  - `@so-css/vue`: thin Vue 3 adapters (Vite library) that render the markup defined by each component's contract, with no internal state or logic.
- A theming system based on `@layer`, tokens derived from a single seed color, and native light/dark scheme support.
- A metadata format describing, for each component, the platform features it uses and the engines it requires, consumed by the docs and the tests.
- A first batch of four components: `SoReadableText`, `SoToc`, `SoDialog`, `SoShapeWrap`.
- A VitePress documentation site with live demos and a compatibility warning.
- Out of scope: the other identified components (Accordion, Tooltip, Select, Textarea, Carousel, StickyHeader), Svelte and React adapters, and any JavaScript or CSS fallback for browsers that do not support a feature.

## Capabilities

### New Capabilities

- `theming`: cascade layers, global and component tokens, palette derivation from a seed color, light/dark schemes, user override rules.
- `compatibility-metadata`: per-component declaration of platform features and required engines, and how it is used (docs, warning, multi-engine tests).
- `component-contract`: rules shared by all components: framework-agnostic markup contract, no JS logic, `so-` naming conventions, variants and values expressed through `data-*` attributes and custom properties.
- `components/readable-text`: text that stays readable on any background (unknown background via `mix-blend-mode`, known background via `contrast-color()`).
- `components/table-of-contents`: table of contents whose entry for the visible section is highlighted through `scroll-target-group` and `:target-current`.
- `components/dialog`: modal dialog driven declaratively (`<dialog>`, `commandfor`/`command`) with CSS entry and exit animations.
- `components/shape-wrap`: content whose text wraps around a shape (an image through its alpha channel, or a geometric shape) using `shape-outside`.

### Modified Capabilities

<!-- None: new project, no existing specs. -->

## Impact

- New repository: monorepo structure and tooling (Vite, Vitest browser mode on Chromium, Firefox and WebKit, vue-tsc, ESLint, publint), with a setup modeled on `vue-dsfr`.
- Continuous integration: a GitHub Actions workflow runs lint, build, type checks, publint, the full test suite on all three engines and the docs build, on pull requests and on pushes to `main`.
- Releases: release-please (Release PRs, linked versions for all packages) in GitHub Actions, only once the tests pass on `main`, then npm publishing via trusted publishing (OIDC) with provenance.
- Dependencies: `vue` as a peerDependency; TypeScript stays on 6.x until `vue-tsc` supports TypeScript 7.
- npm publishing: `@so-css/core` and `@so-css/vue` (the `so-css` npm organization must be reserved).
- Public API: named exports only; a `@so-css/vue/meta` subpath with an `unplugin-vue-components` resolver that also imports the CSS of each component used.
- Components require recent browsers, and some work in a single engine only. This is a deliberate, documented choice.
