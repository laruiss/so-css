# Proposal

## Why

The first release covers four components. Disclosure panels, tooltips and text fields are among the most common reasons to add a script to a page, and the platform now handles each of them natively. A text field is also the first component that carries application data, which requires settling how `v-model` fits with components that contain no logic.

## What Changes

- Add `SoAccordion`: a disclosure panel based on `<details>`, one component per panel, grouped by a shared name when only one may be open.
- Add `SoTooltip`: a short hint shown on hover and focus by the browser itself, currently in Chromium only.
- Add `SoTextarea`: a labelled multi-line field that grows with its content and shows its error message after the user has interacted with it.
- Allow framework adapters to bind the value of a native form field (`v-model` in Vue), as a plain pass-through on which no component behavior depends.
- Add a documentation page for each component, and explain the form field exception in the documentation.
- Use the three components in the demo app, still without JavaScript.
- Out of scope: server-side errors and character counter in `SoTextarea`, rich or interactive tooltips, and the other planned components (Select, Carousel, StickyHeader).

## Capabilities

### New Capabilities

- `components/accordion`: disclosure panel, optionally exclusive within a named group.
- `components/tooltip`: short supplementary hint attached to a button or link.
- `components/textarea`: labelled multi-line text field with automatic height, hint and native validation message.

### Modified Capabilities

- `component-contract`: value binding on native form fields becomes an explicit exception to the absence of JavaScript behavior.
- `demo-site`: the components expected in the demo include the three new ones, and text typed in the demo stays on the page.

## Impact

- `@so-css/core`: three stylesheets, compatibility declarations and markup contracts, included in `all.css`.
- `@so-css/vue`: three named exports, resolved by `soCssResolver`. Nothing changes for existing components.
- Documentation site: three pages, the sidebar, and the "State belongs to the DOM" page.
- Demo app and its integration tests.
- Next minor release of both packages.
