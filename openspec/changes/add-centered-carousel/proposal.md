# Proposal

## Why

`SoCarousel` always stops slides at the start of the list. When slides are looked at one by one, as the phases of the Moon in the demo, users expect the current one in the middle, with its neighbors on each side.

While trying this, a defect was found in the carousel, which is merged but not released: in right-to-left pages, Chromium fills the dots in mirror order. The first slides are in view and the last dots are filled.

## What Changes

- Add a `centered` prop to `SoCarousel`: slides stop in the middle of the carousel, including the first and the last, and only the dot of the slide in the middle is filled.
- Keep slides at the start by default: it suits cards better, as there is no empty space before the first slide.
- Fill the right dots in right-to-left pages, with and without `centered`.
- Document the option with its own example, and use it in the demo app for the phases of the Moon, with their drawing and text centered.
- Out of scope: enlarging or fading slides according to their distance from the middle, and opening on another slide than the first.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `components/carousel`: slides can stop in the middle, and dots are right in right-to-left pages.
- `demo-site`: the phases of the Moon stop in the middle.

## Impact

- `@so-css/core`: the carousel stylesheet and one more markup contract.
- `@so-css/vue`: one optional prop. Nothing changes for carousels that do not use it, except the dots in right-to-left pages.
- Documentation site: the carousel page.
- Demo app: the section about phases and its integration tests.
