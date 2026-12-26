# Tasks

## 1. Monorepo scaffolding

- [x] 1.1 Initialize the pnpm workspace (`pnpm-workspace.yaml` listing `packages/*` and `docs`, root `package.json` with `engines`, `packageManager`, MIT license, English README) and verify `pnpm install` succeeds
- [x] 1.2 Create `packages/core` (`@so-css/core`) and `packages/vue` (`@so-css/vue`, `vue` as peerDependency, `@so-css/core` as `workspace:^` dependency) and verify `pnpm -r ls --depth -1` lists both packages
- [x] 1.3 Add TypeScript `~6.0.x`, `vue-tsc ^3.4`, `@vue/tsconfig` and project references, and verify `pnpm -r exec vue-tsc --noEmit` passes on an empty entry point
- [x] 1.4 Add ESLint with `@antfu/eslint-config`, commitlint (conventional commits), husky and lint-staged, and verify `pnpm lint` passes and a non-conventional commit message is rejected

## 2. Build and test tooling

- [x] 2.1 Set up the core CSS build with Lightning CSS limited to minification (no syntax lowering) and verify that a fixture using nesting, `oklch()` and `light-dark()` comes out of the build unchanged apart from minification
- [x] 2.2 Set up the Vite library build for `@so-css/vue` (ESM only, `vue` external, declarations through `vue-tsc --emitDeclarationOnly`, exports map with `.` and `./meta`) and verify `pnpm build` produces `dist` and `types` and `publint` reports no errors for both packages
- [x] 2.3 Configure Vitest with a jsdom project for unit tests and a browser project (Playwright) with `chromium`, `firefox` and `webkit` instances, and verify a placeholder test runs in each project and each engine

## 3. Documentation site

- [x] 3.1 Scaffold the VitePress site in `docs/` (English, home page, getting started, installation of both packages) wired to the workspace packages, and verify `pnpm docs:build` succeeds
- [x] 3.2 Write the "State belongs to the DOM" page explaining uncontrolled components and declarative controls (`commandfor`, `popovertarget`), and verify it appears in the sidebar of the built site

## 4. Theming

- [x] 4.1 Create the layer order declaration and the reset layer in core, and verify with a browser test that an unlayered user rule overrides a more specific library rule
- [x] 4.2 Create the global tokens derived from `--so-seed` (accent, accent states, surfaces, borders, text, radius) with `light-dark()` values and `@property` registrations where tokens are animated, and verify with browser tests that changing `--so-seed` recolors a fixture and that overriding `--so-accent` alone leaves surfaces derived from the seed
- [x] 4.3 Implement text-on-accent contrast from the accent color, and verify with a browser test in a supporting engine that a very light seed yields dark accent text
- [x] 4.4 Verify with browser tests that a dark system preference and a `color-scheme: dark` subtree switch token values, and that a component token defaults to its global token while remaining individually overridable
- [x] 4.5 Document theming (layers, seed, global and component tokens, schemes, override examples) in the docs site, and verify every documented token exists in the core stylesheets

## 5. Compatibility metadata

- [x] 5.1 Define the compatibility declaration format (features, per-engine minimum version or unsupported) with a JSON schema in core, and verify a schema validation test rejects a declaration missing an engine
- [x] 5.2 Export the declarations from the core package, and verify a consumer test can read a component's feature list and engine versions from the installed package
- [x] 5.3 Make the Vitest browser project run each component's behavior tests only on its declared engines, and verify with fixture declarations that a Chromium-only fixture runs on Chromium only and the overall run stays green
- [x] 5.4 Build a docs component that renders a compatibility table from a declaration, and verify the table updates when a fixture declaration changes
- [x] 5.5 Build the CSS-only unsupported-browser warning for demos (feature queries, no script), and verify with browser tests that it shows when a required feature is missing, hides when supported, and shows with JavaScript disabled
- [x] 5.6 Document the support policy (one stable engine is enough, no flags or previews) and how to read the compatibility tables, and verify the page is linked from every component page template

## 6. Component contract infrastructure

- [x] 6.1 Set up the per-component stylesheet layout, the tokens stylesheet and the aggregated `all.css` in core with matching exports, and verify that importing only tokens plus one component stylesheet styles that component without including others
- [x] 6.2 Implement `soCssResolver` in `@so-css/vue/meta` (resolves `So*` names, adds tokens and component stylesheets as side effects), and verify unit tests for a `So*` name, its side effects, and a non-`So` name returning nothing
- [x] 6.3 Add an automated check that adapters contain no internal state, watchers, lifecycle hooks, DOM calls or event listeners, and verify it fails on a fixture component using `ref()`
- [x] 6.4 Add a reusable contract test helper that renders an adapter and compares its markup to the contract fixture, and verify it on a placeholder component
- [x] 6.5 Add a `so-` naming check over built stylesheets (classes, custom properties, layers), and verify it fails on a fixture containing an unprefixed class
- [x] 6.6 Document usage with named imports, with the resolver, and in plain HTML, and verify each documented snippet against an example app or fixture

## 7. SoReadableText

- [x] 7.1 Write the readable-text stylesheet (blend mode, contrast mode via `--so-readable-text-bg`) and its compatibility declaration, and verify the declaration passes schema validation
- [x] 7.2 Implement the `SoReadableText` adapter (default `span`, configurable element, `data-mode`, background custom property), and verify contract unit tests for default rendering, custom element and contrast mode
- [x] 7.3 Write browser tests for blend mode over black, white and split backgrounds, for isolation, and for contrast mode over dark and light colors, and verify they pass on the declared engines
- [x] 7.4 Write the documentation page with demos, the mid-grey low-contrast example and the pointer to contrast mode, and verify it builds with its compatibility table

## 8. SoToc

- [x] 8.1 Write the table-of-contents stylesheet (scroll-target grouping, current-entry highlight tokens, reduced-motion handling) and its compatibility declaration, and verify the declaration passes schema validation
- [x] 8.2 Implement the `SoToc` adapter (labelled `nav`, nested ordered lists from `items`, default label, label slot), and verify contract unit tests for flat items, nested items, missing label and custom labels
- [x] 8.3 Write browser tests for the highlight while scrolling, after following a link, with themed tokens, and with reduced motion, and verify they pass on the declared engines
- [x] 8.4 Inspect the accessibility tree in each supported engine to see whether the current entry is exposed as current, and record the findings
- [x] 8.5 Write the documentation page with a demo and the recorded accessibility findings, and verify it builds with its compatibility table

## 9. SoDialog

- [x] 9.1 Write the dialog stylesheet (top layer appearance, backdrop, entry and exit animations, reduced motion, `--so-dialog-*` tokens) and its compatibility declaration, and verify the declaration passes schema validation
- [x] 9.2 Implement the `SoDialog` adapter (required id, title labelling, body and optional actions, built-in close button with customizable name, dismissal option defaulting to `closerequest`), and verify contract unit tests for each of these
- [x] 9.3 Write browser tests for opening from a declarative control, focus moving in and returning, Escape, close button, close-command action, the three dismissal options, the exit animation and reduced motion, and verify they pass on the declared engines
- [x] 9.4 Write the documentation page with demos, including the declarative opening control, and verify it builds with its compatibility table

## 10. SoShapeWrap

- [x] 10.1 Write the shape-wrap stylesheet (contained float, logical sides, image outline with threshold and margin tokens, geometric shape token) and its compatibility declaration, and verify the declaration passes schema validation
- [x] 10.2 Implement the `SoShapeWrap` adapter (image source and alternative text or custom visual, `data-side`, inline custom properties for threshold, margin and shape), and verify contract unit tests for each of these
- [x] 10.3 Write browser tests for float containment, sides in LTR and RTL, wrapping around a same-origin transparent PNG, custom margin, circle shape, and rectangular fallback with a cross-origin image, and verify they pass on the declared engines
- [x] 10.4 Write the documentation page with the cross-origin limitation shown before the examples and the geometric alternative, and verify it builds with its compatibility table

## 11. Releases

- [x] 11.1 Add the release-please manifest configuration (both packages, `linked-versions` and `node-workspace` plugins) and the GitHub Actions workflow, and verify a dry run proposes the same version for both packages
- [x] 11.2 Verify that the `node-workspace` plugin keeps the `workspace:^` dependency of `@so-css/vue` on `@so-css/core` intact in the Release PR, and adjust the configuration if it does not
- [x] 11.3 Add the npm publishing step (runs only when releases are created, `pnpm publish` with trusted publishing and provenance), and verify with `pnpm publish --dry-run` that the packed `@so-css/vue` depends on a concrete `@so-css/core` version
- [x] 11.4 Make the release and publishing jobs depend on the test workflow, and verify through the job graph that neither can run when the tests fail

## 12. Integration checks

- [x] 12.1 Build a minimal Vue example app consuming the published-shape packages through the resolver, and verify all four components render and behave as documented, with only the used components' CSS in the bundle
- [x] 12.2 Server-render a page with all four components and verify their behavior works with JavaScript disabled
- [x] 12.3 Run `openspec validate add-so-css-foundation --strict`, the full test suite on all engines, `pnpm build`, `publint` and `pnpm docs:build`, and verify all pass
- [x] 12.4 Add a GitHub Actions test workflow (pull requests and pushes to `main`) running lint, build, type checks, publint, the full test suite on all engines and the docs build, and verify each of these steps passes in a fresh clone
- [x] 12.5 Verify the test workflow passes on GitHub, including the three engines on Linux

## Workflow follow-up

- Reserve the `so-css` organization on npm and configure trusted publishing for both packages before the first release.
- Archive the change once implementation is reviewed.
