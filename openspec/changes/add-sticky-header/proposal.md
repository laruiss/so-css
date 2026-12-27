# Proposal

## Why

Headers that stay at the top, gain a shadow once content scrolls under them, or step aside while reading are usually driven by scroll listeners. `position: sticky` handles the first part everywhere, and Chromium can now style an element from its own scroll state, so the library can offer the whole pattern without a script.

## What Changes

- Add `SoStickyHeader`: a header that sticks to the top of the page, which looks raised once it is stuck, and slightly lighter while scrolling up in the dark scheme.
- Add an opt-in `auto-hide` option: the header slides out of view while the page scrolls down, and comes back when it scrolls up or when focus enters it.
- Keep the targets of in-page links below the header, from a height token.
- These scroll effects are enhancements: they currently work in Chromium only, and the header sticks in the three engines without them.
- Add a documentation page, and replace the fixed bar of the demo app with the component.
- Out of scope: shrinking the header on scroll, sticking to another edge than the top, and detecting inner scroll areas for `auto-hide` (a page can declare one).

## Capabilities

### New Capabilities

- `components/sticky-header`: page header that stays at the top, with a raised look when stuck and optional hiding while scrolling down.

### Modified Capabilities

- `demo-site`: the demo uses a sticky header, and tells visitors when their browser does not show its raised look.

## Impact

- `@so-css/core`: one stylesheet, compatibility declaration with three enhancements, and markup contracts, included in `all.css`. The stylesheet sets `scroll-padding-top` on the root element of pages using the component, and a scroll-state container named `so-scroller` on it.
- `@so-css/vue`: one named export and its types, resolved by `soCssResolver`. Nothing changes for existing components.
- Browser test helpers: a command that scrolls with the mouse wheel.
- Documentation site: one page and the sidebar.
- Demo app: its top bar and scroll margins, and its integration tests.
- Next minor release of both packages.
