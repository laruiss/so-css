# Proposal

## Why

In a centered carousel, only the position of the current slide and its dot tell it apart from its neighbors, and there are no dots in Firefox and Safari. Users expect the slide being shown to stand out.

## What Changes

- Add a `--so-carousel-side-scale` token to `SoCarousel`: in a centered carousel, the slides that are not in the middle are displayed at this scale. Each slide grows as it reaches the middle and shrinks as it leaves.
- Keep `1` as the default: nothing changes for existing carousels.
- Document the token with the centered example, and set it in the demo app for the phases of the Moon.
- Out of scope: fading the neighbors, which was tried and made their text hard to read, and highlighting a slide in a carousel that is not centered, where several slides are current.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `components/carousel`: the slide in the middle can stand out by its size.
- `demo-site`: the current phase of the Moon is larger than its neighbors.

## Impact

- `@so-css/core`: the carousel stylesheet and its compatibility declaration. No change of markup.
- `@so-css/vue`: nothing.
- Documentation site: the carousel page.
- Demo app: one declaration and its integration tests.
