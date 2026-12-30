# Tasks

## 1. Styles

- [x] 1.1 Write browser tests in the three engines for the size of each slide at rest, from the first to the last, in both directions, with a single slide, without the token and in a carousel that is not centered, and verify they fail
- [x] 1.2 Add `--so-carousel-side-scale` as in D3 and D4, complete the compatibility declaration, and verify these tests and the stylesheet, naming, layer and MDN data tests pass

## 2. Documentation

- [x] 2.1 Use the token in the centered example, add it to the table with its recommended values and the browsers that show it, and verify the docs build and the documentation tests pass

## 3. Demo app

- [x] 3.1 Set the token for the phases, and verify the page in light and dark schemes, in the three engines and at phone width
- [x] 3.2 Extend the integration tests to the size of the current phase in the built page, and verify they pass

## 4. Integration checks

- [ ] 4.1 Check the effect in the iOS simulator, then on an iPhone, and record in the documentation what was checked, for this change and for `add-centered-carousel`
- [ ] 4.2 Run `openspec validate --strict`, lint, type checks, publint, the full test suite on all engines and both Netlify builds, and verify all pass

## Workflow follow-up

- Merge the pull request, keeping its commits, then the Release PR, to publish the carousel in one minor version.
- Archive `add-centered-carousel`, then this change, once the implementation is reviewed.
