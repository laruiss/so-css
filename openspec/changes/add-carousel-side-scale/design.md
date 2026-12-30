# Design

## Context

See `proposal.md` for the motivation. The decisions of the carousel and of its `centered` option apply (changes `add-carousel` and `add-centered-carousel`): no JavaScript logic, and a view timeline on each slide, reduced to a line in the middle of a centered carousel.

The findings marked "tested" come from throwaway pages run in Chromium 161, Chrome 159, Firefox 162 and WebKit 27.2, with slides of `30%` and `100%`, one to eight slides, in both directions.

## Goals / Non-Goals

**Goals:**

- The slide in the middle is the only one at full size when the carousel is at rest, in every engine with scroll-driven animations.
- Where they are missing, all slides stay at full size.

**Non-Goals:**

- Other effects. Users can style the content of slides, but the library offers one effect that is safe to read.

## Decisions

### D1. Smaller neighbors, not faded ones

Three versions were compared on the demo, in light and dark schemes: neighbors at 75%, at 55% opacity, and both. Opacity lowers the contrast of all the text, and the gray lines became hard to read. The scale keeps contrast.

The neighbors shrink rather than the middle slide growing: the list clips what overflows, and the layout of slides does not change.

### D2. A token, active only with `centered`

`--so-carousel-side-scale` is a number, `1` by default. The effect is one value, so a token is enough, where `centered` needed an attribute.

### D3. Driven by the timeline of the slide

The timeline that fills the dots of a centered carousel already covers the time a slide is on the middle line, and 50% of it is the exact center. The slide gets an animation from the token to `1` at 50%, and back, filled on both sides. At rest, one slide is at `1` and all others at the token (tested in the three engines). The growth follows the finger, without a duration.

The low value is in the keyframes, not in a base rule, so engines without timelines keep full size.

As for the dots, only longhands are used, or the minifier merges the timeline into the shorthand.

### D4. Right-to-left pages in Chromium

Chromium computes view timelines in mirror order there, so the wrong slide would grow. The workaround of the dots, `:target-current`, only selects markers and cannot style a slide.

The slide uses the scroll timeline of the list instead, which is right in Chromium. In a centered carousel, slides are evenly spaced, so slide `i` of `n` is in the middle at `(i - 1) / (n - 1)` of the scroll, computed with `sibling-index()` and `sibling-count()`. Tested in both directions, and a single slide is excluded, as it would divide by zero.

- **Consequence**: this needs `sibling-index()`, from Chromium 138. Before, slides stay at full size in right-to-left pages.
- **Consequence**: it is exact only when all slides have the same width, which the component ensures.
- **Rejected alternative**: this computation in every engine and direction. `sibling-index()` is newer than view timelines, so fewer browsers would have the effect.

The test that fails once Chromium is fixed also covers this workaround.

### D5. Reduced motion

The size only changes with a movement started by the user, and at rest it is a static difference. With reduced motion, the buttons and dots already move without animation, so the size changes at once. Nothing else is needed.

## Risks / Trade-offs

- [Text of the neighbors gets smaller: 15 pixels become 11 at 75%] → the documentation recommends 0.75 or more, and the text is at full size once its slide is in the middle.
- [Safari on iOS does not always behave as Playwright's WebKit] → a throwaway page worked in the iOS 27.3 simulator; check the demo there and on an iPhone.
- [Snapping uses the scaled box of slides] → they are scaled from their center, so the middle does not move (tested, at most one pixel off in WebKit).
- [This change relies on `add-centered-carousel`] → archive that one first.
