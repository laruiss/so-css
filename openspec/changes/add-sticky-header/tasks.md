# Tasks

## 1. SoStickyHeader styles and contract

- [x] 1.1 Write the markup contracts (default, other element, auto-hide) and the compatibility declaration with its two enhancements, and verify the schema and MDN data tests pass
- [x] 1.2 Write the stylesheet (sticky root, bar, border, shadow, height and `scroll-padding-top`, auto-hide, reduced motion, `--so-sticky-header-*` tokens), and verify the stylesheet, naming and layer tests pass
- [x] 1.3 Write browser tests for sticking, opaque background, border, in-page links, height token, token override and page with a CSS reset, and verify they pass on the three engines
- [x] 1.4 Add a browser command that scrolls with the mouse wheel, write tests for the shadow (top and middle of a page) and for auto-hide (down, up, before sticking, option not set, focus inside, reduced motion) on Chromium, and for the header staying visible on Gecko and WebKit, and verify they pass
- [x] 1.5 Test the component together with `SoToc`, and verify the current section is still the one in view
- [x] 1.6 Check the header in light and dark schemes and with forced colors, and verify it stays separated from the content in the three engines

## 2. SoStickyHeader adapter

- [x] 2.1 Implement the `SoStickyHeader` adapter (`as`, `autoHide`, default slot), export it with its types, and verify contract unit tests for each option, the check for logic, the type check and the resolver test

## 3. Documentation

- [x] 3.1 Write the documentation page with a demo of the default header and one of `auto-hide`, each with its Vue, HTML output and CSS tabs, plus props, slot, tokens, limits (root element, page scrolling, wrapped content, `overflow` ancestors) and compatibility table, add it to the sidebar, and verify the docs build and the documentation tests pass
- [x] 3.2 Check that the demos can be scrolled within the page without affecting the documentation's own header, in the three engines and at phone width, and verify there is no horizontal overflow

## 4. Demo app

- [x] 4.1 Replace the fixed bar with `SoStickyHeader`, review the hero, the position of the table of contents and the scroll margins, add the note for browsers without the shadow, and verify the page in light and dark schemes and at phone width
- [x] 4.2 Add `SoStickyHeader` to the list of components at the end of the demo with an internal link, update the entry of `SoReadableText`, and verify the links
- [x] 4.3 Extend the integration tests with JavaScript disabled to the header staying visible while scrolling and to targets of the table of contents not being covered, and verify they pass

## 5. Integration checks

- [x] 5.1 Check the header on an iPhone and with VoiceOver in Safari, and record in the documentation what was checked
- [x] 5.2 Run `openspec validate --strict`, lint, type checks, publint, the full test suite on all engines and both Netlify builds, and verify all pass in a fresh clone

## Workflow follow-up

- Merge the pull request, then the Release PR, to publish the next minor version.
- Archive the change once the implementation is reviewed.
