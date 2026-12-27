# Proposal

## Why

The HTML markup and the CSS are the real product of so-css, yet the documentation barely shows them. Each page ends with a hand-written "Plain HTML" block, unrelated to the demos and checked by no test, and the CSS is not shown at all.

## What Changes

- Each main demo shows, next to the live result, the Vue code and the HTML it produces. All three come from the same file.
- The first demo of each page also shows the source stylesheet of the component, in a third tab, with links to the file on GitHub and to the tokens it relies on.
- The hand-written "Plain HTML" sections are removed. The advice they contain is kept, next to the matching demo.
- The Accordion page is converted first, as a pilot. The six other pages are converted only once the maintainer has approved the result.

## Capabilities

### New Capabilities

- `component-docs`: what the documentation page of a component shows about its demos, its markup and its styles.

### Modified Capabilities

None.

## Impact

- `docs/`: a build-time Vite plugin, demo files, component pages.
- New development dependencies of the private docs package: Prettier, the Vue plugin of Vite, Vite, and the Vue server renderer.
- No change to the published packages, so no release.
