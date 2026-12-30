# Design

## Context

See `proposal.md` for the motivation. The decisions of the carousel apply, in `archive/2026-12-28-add-carousel/design.md`: no JavaScript logic, dots filled from a view timeline, inner shadows without generated controls.

The findings marked "tested" come from throwaway pages run in Chromium 161, Firefox 162 and WebKit 27.2, and in Chrome 159 for the dots. Sizes tested: the default, `20%`, `30%`, `120px` and `900px`, in a carousel of 300 pixels.

## Goals / Non-Goals

**Goals:**

- Every slide can reach the middle, in every engine and in both directions.
- Exactly one dot is filled when a centered carousel is at rest.

**Non-Goals:**

- Several alignments. Stopping slides at the end of the list has no known use.

## Decisions

### D1. A boolean prop, exposed as an attribute

`centered` renders `data-centered` on the root, as `autoHide` renders `data-auto-hide` in `SoStickyHeader`.

- **Rejected alternative**: a token such as `--so-carousel-align: center`. Snapping accepts it, but the margins and the dots also have to change, which a value alone cannot do in every engine.

### D2. Space before the first slide and after the last

`scroll-snap-align: center` is not enough: the first and last slides cannot reach the middle, as there is nothing to scroll on their side. The first slide gets a start margin and the last an end margin of half the remaining width, `(100% - slide width) / 2`. The width used is the limited one, `min(var(--so-carousel-slide-size, …), <limit>)`, or a slide set wider than the carousel would be off center (tested).

- **Rejected alternative**: padding on the list. `--so-carousel-slide-size: 30%` would then be 30% of what is left, and slides would shrink.
- **Rejected alternative**: pseudo-elements as spacers. The list already uses both for its shadows.
- **Consequence**: `--so-carousel-slide-size` must be a length or a percentage with `centered`, not a keyword such as `max-content`. This is documented.

`scroll-padding-inline`, which keeps slides clear of the start shadow, is not needed and is reset.

### D3. One filled dot

By default, the dots of all the slides in view are filled. In a centered carousel only one slide is current, so `view-timeline-inset: calc(50% - 1px)` reduces the view to a line in the middle, and the range covers the time a slide is on that line. Exactly one dot is filled at each stop, for all tested sizes (tested).

- **Rejected alternative**: a range in percentages, such as `cover 38% cover 62%`. It depends on the width of slides.

### D4. Dots in right-to-left pages

In a horizontal list in a right-to-left page, Chromium computes the position of view timelines in mirror order, even without this component. With six slides and the first three in view, the last three are found in view (tested in 159 and 161). Firefox and WebKit are right, but have no dots.

In right-to-left pages, dots are therefore filled from `:target-current`, the single current marker of the browser, without a timeline. In a centered carousel the result is the same as from left to right (tested). In the default one, a single dot is filled instead of one per slide in view, and near the end one can be skipped (tested: 1, 2, 3, 5, 6). This is the limit that made us choose a timeline, but it is better than wrong dots. A test fails when Chromium is fixed, so that the workaround can be removed.

### D5. When every slide fits

A centered carousel with at least two slides can always scroll, as each one has to reach the middle: its controls stay. With a single slide there is nothing to scroll, and no controls (tested). This is documented.

### D6. Content of slides

The component does not align the content of slides, as for the default carousel. Text stays at the start of its slide, which looks off center when the slide has no visible border. The documentation says so, and the demo centers its drawings and texts.

### D7. Demo

The phases use `centered`. On large screens, two phases are visible at first instead of three, with an empty space before the first one. All the text stays in the page.

## Risks / Trade-offs

- [Empty space before the first slide can look like a mistake] → the option is off by default, and the documentation says when to use it.
- [Safari on iOS does not always behave as Playwright's WebKit, as the shadows showed] → check in the simulator and on an iPhone.
- [The minifier can rewrite new declarations, as it did for the dots] → the demo test checks the built CSS.
