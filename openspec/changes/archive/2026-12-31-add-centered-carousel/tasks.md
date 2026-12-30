# Tasks

## 1. Styles and contract

- [x] 1.1 Write a browser test that shows the mirrored dots in a right-to-left page, fix them as in D4, and verify the test passes, with another one that fails once Chromium no longer needs the workaround
- [x] 1.2 Write the centered markup contract, and verify the contract tests pass
- [x] 1.3 Write the centered styles (snapping, margins of the first and last slides, dots, scroll padding), and verify the stylesheet, naming and layer tests pass
- [x] 1.4 Write browser tests in the three engines for the first, middle and last slides, the arrow keys, several widths including wider than the carousel, right-to-left pages, a single slide and the shadows, and verify they pass
- [x] 1.5 Write browser tests on Chromium for the buttons, the single filled dot at each step and the absence of controls with one slide, and verify they pass
- [x] 1.6 Check light and dark schemes and forced colors side by side, and verify the filled dot can be told apart

## 2. Adapter

- [x] 2.1 Add the `centered` prop and its type, and verify contract unit tests, the check for logic and the type check

## 3. Documentation

- [x] 3.1 Add a section with an example of a centered carousel and its Vue, HTML output and CSS tabs, when to use it, the alignment of content, the accepted widths and the controls that stay, add the prop to the table and the limit of dots in right-to-left pages, and verify the docs build and the documentation tests pass

## 4. Demo app

- [x] 4.1 Center the phases with their drawing and text, and verify the page in light and dark schemes, in the three engines and at phone width
- [x] 4.2 Extend the integration tests to the centered phase and its single filled dot in the built page, and verify they pass

## 5. Integration checks

- [x] 5.1 Check the centered carousel in the iOS simulator, then on an iPhone, and record in the documentation what was checked
- [x] 5.2 Run `openspec validate --strict`, lint, type checks, publint, the full test suite on all engines and both Netlify builds, and verify all pass in a fresh clone

## Workflow follow-up

- Merge the pull request, keeping its commits, then the Release PR, to publish the carousel with this option in one minor version.
- Archive the change once the implementation is reviewed.
