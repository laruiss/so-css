# Tasks

## 1. SoCarousel styles and contract

- [x] 1.1 Write the markup contracts (default, translated labels) and the compatibility declaration, and verify the schema and MDN data tests pass
- [x] 1.2 Write the stylesheet (snapping, slide width, buttons, dots, hiding useless controls, engines without controls, reduced motion, forced colors, `--so-carousel-*` tokens), and verify the stylesheet, naming and layer tests pass
- [x] 1.3 Write browser tests for snapping, arrow keys, focus in a slide out of view, slide width, tokens and page with a CSS reset, and verify they pass on the three engines
- [x] 1.4 Write browser tests on Chromium for the buttons (names, disabled state, right-to-left), the dots (names, current one at load and after sliding), the page position and URL, and the absence of controls when all slides fit, and on Gecko and WebKit for the visible edge of the next slide, and verify they pass
- [x] 1.5 Check light and dark schemes, forced colors and each state of the controls side by side, and verify every state can be told apart
- [x] 1.6 Check what happens to focus when a focused button becomes disabled, and record it in the documentation

## 2. SoCarousel adapters

- [x] 2.1 Implement `SoCarousel` and `SoCarouselSlide`, export them with their types, and verify contract unit tests, the check for logic and the type check
- [x] 2.2 Make the resolver load the parent stylesheet for `SoCarouselSlide`, and verify with a resolver test that every exported component resolves to a stylesheet that exists

## 3. Documentation

- [x] 3.1 Write the documentation page with a demo of the default carousel and one with several slides visible, each with its Vue, HTML output and CSS tabs, plus props, slots, tokens, advice on content and number of slides, limits and compatibility table, add it to the sidebar, and verify the docs build and the documentation tests pass
- [x] 3.2 Check the demos in the three engines and at phone width, and verify there is no horizontal overflow of the page

## 4. Demo app

- [x] 4.1 Replace the grid of phases with the carousel, add the note for browsers without controls, and verify the page in light and dark schemes and at phone width
- [x] 4.2 Add `SoCarousel` to the list of components at the end of the demo with an internal link, and verify the links
- [x] 4.3 Extend the integration tests with JavaScript disabled to a dot and a button of the carousel, and verify they pass

## 5. Integration checks

- [x] 5.1 Check the carousel on an iPhone and with VoiceOver in Safari and Chrome, and record in the documentation what was checked
- [x] 5.2 Run `openspec validate --strict`, lint, type checks, publint, the full test suite on all engines and both Netlify builds, and verify all pass in a fresh clone

## Workflow follow-up

- Merge the pull request, keeping its commits, then the Release PR, to publish the next minor version.
- Archive the change once the implementation is reviewed.
