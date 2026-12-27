# Tasks

## 1. SoSelect styles and contract

- [x] 1.1 Write the markup contracts (default, messages, placeholder with groups and disabled options, chosen value) and the compatibility declaration with the menu as an enhancement, and verify the schema and MDN data tests pass
- [x] 1.2 Write the stylesheet (field, hint, error, menu in `@supports`, `--so-select-*` tokens), and verify the stylesheet, naming and layer tests pass
- [x] 1.3 Write browser tests for the label, focus, placeholder, required field, error timing, form submission, token override and page with a CSS reset, and verify they pass on the three engines
- [x] 1.4 Write browser tests for the styled menu (colors, chosen mark, keyboard) on Chromium and WebKit, for the native fallback on Gecko, and for the accessible description with and without error on Chromium, and verify they pass
- [x] 1.5 Check the closed field and the open menu in light and dark schemes and with forced colors, and verify text, border and focus stay visible in the three engines

## 2. SoSelect adapter

- [x] 2.1 Add fixtures to the check for logic in adapters for a field rendered with or without `v-model`, and verify that testing the presence of the binding is accepted that marking the chosen option is accepted, and that any other reading of its value is still reported
- [x] 2.2 Implement the `SoSelect` adapter (label, options and groups, placeholder, hint, error, slots, attributes passed to the field, bound and unbound fields), export it with its types, and verify contract unit tests for each option, the type check and the resolver test
- [x] 2.3 Write unit tests for two-way binding, a binding starting from `undefined`, the kebab-case prop and an unbound field after an unrelated update, and verify they pass
- [x] 2.4 Write tests for server rendering and hydration with the built package (bound value chosen in the HTML, unbound field unchanged, choice made before hydration with and without `v-model`), and verify they pass on the three engines

## 3. Documentation

- [x] 3.1 Write the documentation page with a `DemoBlock` for each main demo (Vue, HTML output and CSS tabs), props, option types, slots, tokens, use with and without `v-model`, a warning about `v-model` on server-rendered pages, limits, and compatibility table, add it to the sidebar, and verify the docs build and the documentation tests pass
- [x] 3.2 Mention `SoSelect`, how the chosen option is marked and the choice made before hydration in the "Form fields" section of "State belongs to the DOM", and verify its links work
- [x] 3.3 Check the page in the three engines and at phone width, with the theme of the documentation, and verify the field and its menu look as in the demo app
- [x] 3.4 Show the CSS tab on every demo of all component pages, and verify that a documentation test requires it
- [x] 3.5 Document how an application can keep a choice made before hydration, and verify the solution with a hydration test on the three engines

## 4. Demo app

- [x] 4.1 Add "Which phase was it?" to the "Your observation" section, with the notice that nothing is sent and the note for browsers showing their native menu, and verify the page in light and dark schemes and at phone width
- [x] 4.2 Add `SoSelect` to the list of components at the end of the demo with an internal link to the place where it is used, and verify the link reaches the field
- [x] 4.3 Extend the integration tests with JavaScript disabled to the choice, its error message, the notice and the absence of any request, and verify they pass

## 5. Integration checks

- [ ] 5.1 Check the field with VoiceOver in Safari and its menu on the iOS Simulator, and record in the documentation what was checked
- [x] 5.2 Run `openspec validate --strict`, lint, type checks, publint, the full test suite on all engines and both Netlify builds, and verify all pass in a fresh clone

## Workflow follow-up

- Merge the pull request, then the Release PR, to publish the next minor version.
- Archive the change once the implementation is reviewed.
