# Tasks

## 1. Form field rule

- [ ] 1.1 Extend the check for logic in adapters to accept `defineModel` only when bound to a native form field, and verify with fixtures that a pass-through is accepted and that any other use is reported
- [ ] 1.2 Explain the form field exception in "State belongs to the DOM", and verify the docs build

## 2. SoAccordion

- [ ] 2.1 Write the stylesheet (panel, adjacent panels, height animation, reduced motion, `--so-accordion-*` tokens), the markup contracts and the compatibility declaration with its enhancement, and verify the schema and MDN data tests pass
- [ ] 2.2 Implement the `SoAccordion` adapter (title prop and slot, `name`, `open`) and export it, and verify contract unit tests for each option and the resolver test
- [ ] 2.3 Write browser tests for toggling with pointer and keyboard, independent and exclusive panels, initial state after an unrelated update, joined panels, animation and reduced motion, and verify they pass on the three engines
- [ ] 2.4 Write the documentation page (demos, props, slots, tokens, plain HTML, compatibility table, heading advice), add it to the sidebar, and verify the docs build

## 3. SoTooltip

- [ ] 3.1 Write the stylesheet (placement, flipping, transition, reduced motion, `--so-tooltip-*` tokens), the markup contracts and the compatibility declaration, and verify the schema and MDN data tests pass
- [ ] 3.2 Implement the `SoTooltip` adapter (required id, `placement`) and export it, and verify contract unit tests for each option and the resolver test
- [ ] 3.3 Write browser tests for hover, keyboard focus, Escape, pointer over the tooltip, each placement, flipping and the description of the control, and verify they pass on Chromium
- [ ] 3.4 Verify in Firefox and WebKit that the tooltip stays hidden and its control works, check the touch behavior on a device, and record the findings in the documentation
- [ ] 3.5 Write the documentation page (demos, props, tokens, plain HTML, compatibility table, "never essential information" advice), add it to the sidebar, and verify the docs build and the warning shows in an unsupported engine

## 4. SoTextarea

- [ ] 4.1 Write the stylesheet (field, automatic height and limits, hint, error, `--so-textarea-*` tokens), the markup contracts and the compatibility declaration, and verify the schema and MDN data tests pass
- [ ] 4.2 Implement the `SoTextarea` adapter (required label, hint, error, attributes passed to the field, `v-model`) and export it, and verify contract unit tests for each option, two-way binding and the resolver test
- [ ] 4.3 Write browser tests for growing, minimum and maximum height, error timing, and form submission, and verify they pass on the three engines, with a Chromium test for the accessible description with and without error
- [ ] 4.4 Test text typed before hydration of a server-rendered bound field, and record the outcome in the documentation
- [ ] 4.5 Write the documentation page (demos, props, slots, tokens, plain HTML, use with and without `v-model`, compatibility table), add it to the sidebar, and verify the docs build

## 5. Demo app

- [ ] 5.1 Add the "Common questions" section with accordions, the landmark tooltips and the "Your observation" section, with their entries in the table of contents, and verify the page in light and dark schemes and at phone width
- [ ] 5.2 Extend the integration tests with JavaScript disabled to the three components, the notice next to the field and the absence of any request containing the typed text, and verify they pass
- [ ] 5.3 Update the list of components at the end of the demo, and verify its content matches the page

## 6. Integration checks

- [ ] 6.1 Check the three components with a screen reader in an engine other than Chromium, and record the findings in their documentation
- [ ] 6.2 Run `openspec validate --strict`, lint, type checks, publint, the full test suite on all engines and both Netlify builds, and verify all pass in a fresh clone

## Workflow follow-up

- Review and merge the Release PR to publish the next minor version.
- Archive the change once implementation is reviewed.
