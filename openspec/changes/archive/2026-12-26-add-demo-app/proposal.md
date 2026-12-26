# Proposal

## Why

The documentation shows each component in isolation, and the existing example app only exists for integration tests. Nothing shows the components working together on a real page, nor proves the project's main claim: these behaviors need no JavaScript.

## What Changes

- Add a demo app, a short illustrated guide to the Moon, where each of the four components has a real purpose.
- Publish it as static HTML and CSS, with no JavaScript at all.
- Let visitors change the accent color and the color scheme, to show theming from a single seed.
- Publish the demo on Netlify, updated on every push to `main`, next to the documentation site that builds from the same repository.
- Link the demo and the documentation to each other.
- Add root scripts to run and build the demo, and to run the existing example app.

## Capabilities

### New Capabilities

- `demo-site`: public demo page showing the components working together without JavaScript, linked with the documentation.

### Modified Capabilities

<!-- None. -->

## Impact

- New private workspace package `examples/demo`. Nothing changes in the published packages.
- New `netlify.toml` at the root, and a second Netlify site connected to the GitHub repository.
- New integration test, run by the existing test workflow.
