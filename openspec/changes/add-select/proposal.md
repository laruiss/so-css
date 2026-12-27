# Proposal

## Why

Styling the menu of a `<select>` has long been a reason to replace it with a scripted component, often at the cost of keyboard support, accessibility or form submission. Two stable engines can now style the native menu in CSS, and the native field works everywhere, so the library can offer a select without a script.

## What Changes

- Add `SoSelect`: a labelled native `<select>` with a hint and a validation message, on the model of `SoTextarea`. Its options are given as data, optionally in groups, with an optional placeholder.
- Style the closed field in every engine, and the open menu where the engine allows it (Chromium and WebKit). Gecko shows its native menu.
- Support `v-model` as an optional pass-through, like `SoTextarea`. Without it, the field stays entirely native.
- Add a documentation page and use the component in the demo app, still without JavaScript.
- Out of scope: multiple selection, icons or other rich content in options, custom content in the closed field, filtering options by typing, and server-side errors.

## Capabilities

### New Capabilities

- `components/select`: labelled native choice field with options given as data, groups, placeholder, hint, validation message, and a styled menu where available.

### Modified Capabilities

- `component-contract`: an adapter may compare options with the bound value, only to mark the chosen one in the HTML.
- `component-docs`: every demo of a component page shows the source stylesheet, not only the first one.
- `demo-site`: the demo uses a choice field, tells visitors when their browser shows its native menu, and keeps their choice on the page like their text.

## Impact

- `@so-css/core`: one stylesheet, compatibility declaration and set of markup contracts, included in `all.css`.
- `@so-css/vue`: one named export and its types, resolved by `soCssResolver`. Nothing changes for existing components.
- Check for logic in adapters: one narrow exception, to mark the chosen option, and new fixtures.
- Documentation site: a CSS tab on every demo of the existing pages, one new page, the sidebar, and the "Form fields" section of "State belongs to the DOM".
- Demo app and its integration tests.
- Next minor release of both packages.
