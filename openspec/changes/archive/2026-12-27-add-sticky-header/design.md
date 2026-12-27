# Design

## Context

See `proposal.md` for the motivation. The founding decisions apply: no JavaScript logic, one stable engine is enough, and purely cosmetic features missing from some engines are declared as enhancements.

Support in stable browsers, from the MDN data installed in the repository:

| Feature | Chromium | Gecko | WebKit | Used for |
| --- | --- | --- | --- | --- |
| `position: sticky` | 56 | 32 | 13 | Header |
| `scroll-padding-top` | 69 | 68 | 14.1 | In-page links |
| `scroll-state(stuck)` | 133 | no | no | Raised look |
| `scroll-state(scrolled)` | 144 | no | no | `auto-hide`, background on the way up |

A throwaway prototype was run in the three Playwright engines (Chromium 161, Firefox 162, WebKit 27.2). The findings below marked "tested" come from it.

## Goals / Non-Goals

**Goals:**

- A header that is usable and clearly separated from the content in every engine.
- No layout shift while scrolling.

**Non-Goals:**

- The same scroll effects in every engine.
- Several headers stacked under each other.

## Decisions

### D1. Markup

```html
<header class="so-sticky-header">
  <div class="so-sticky-header__bar">…</div>
</header>
```

The root is sticky and is the scroll-state container. A container cannot be styled by its own query, so the visible bar is a child. The `as` prop changes the root element, as in `SoReadableText`, and defaults to `header`.

### D2. Stuck state from a container query

The raised look is applied by `@container scroll-state(stuck: top)`. It appears as soon as the header sticks and goes away when it is released. Tested at the top and in the middle of a page, in grid and flex layouts, with two headers, in an inner scroll area, and below a page padding.

- **Dark pages**: a soft black shadow does not show on a dark background: it changed the page by 5 levels out of 255. Even opaque black only changes it by 11. In the dark scheme the shadow is therefore a gray lighter than the page, derived from the seed (56 levels), and the stuck bar also takes the raised surface color, which is lighter than the page. In the light scheme it takes a light gray (90%), as the page is almost white already. It reads a little like a glow, which the user preferred to a shadow that does not show. A custom background is kept when stuck, unless the stuck one is set too.
- **Rejected alternative**: a scroll-driven animation. It works in the three engines and was tested, but needs an extra empty marker element before the header, which adds a gap in grid and flex layouts. The user chose the state query.

### D3. A header that is complete without the effects

The bar always has an opaque background and a thin bottom border. In Gecko and WebKit it therefore stays separated from the content scrolling under it. The effects are declared as enhancements with `gecko: false` and `webkit: false`.

### D4. Height token and in-page links

`--so-sticky-header-height` (4rem by default) is the minimum height of the bar, and `:root:has(.so-sticky-header)` uses it for `scroll-padding-top`. Without it, the target of a link is hidden under the header (tested).

- The rule is in the `so.components` layer, so a page can override it with its own.
- The token has to be set on the root element to change both. The documentation says so.
- CSS cannot measure the header: if its content wraps on two lines, the token must be increased. This is documented too.

### D5. Hiding while scrolling down

`auto-hide` renders `data-auto-hide`, and is off by default. The bar is moved out of view when the header is stuck **and** the page was last scrolled towards the bottom.

- **Container on the root element**: `scrolled` is a state of the scrolling area, not of the header. An unnamed query is answered by the header itself and never matches (tested). `:root:has(.so-sticky-header)` is therefore a scroll-state container named `so-scroller`. It is set on every page using the component, as the background below needs it too.
- **Background on the way up**: with or without the option, the stuck bar is a little lighter after scrolling up: 28% instead of 23% in the dark scheme, 94% instead of 90% in the light one. Both differ from the released bar (18% and 99%): white on the way up could not be told from it. Custom backgrounds are kept, unless the one for this state is set too.
- **Inner scrolling areas**: the closest container with that name answers, so a page can give it to an inner area with `container: so-scroller / scroll-state` (tested). The component does not do it by itself, as it cannot know which ancestor scrolls. The documentation uses this for its demo.
- **Focus**: the bar is never hidden while focus is inside it, so keyboard users always see the focused element (tested).
- **Clicks**: the box of the header stays in place when the bar is hidden, so it ignores the pointer and only the bar receives it.
- **Movement**: only `translate` changes, so the content does not move. With reduced motion, the change is immediate.
- Chromium only updates this state when the user scrolls, not on scripted scrolling (tested). Tests must use the wheel or the keyboard.

### D6. No shrinking

Changing the height of a stuck header moves the content under the reader and can make the state flicker.

### D7. Demo

`SoStickyHeader` replaces the fixed bar, without `auto-hide`, so that the links to the documentation and the repository stay visible. The bar no longer blends with the page: `SoReadableText` keeps the main title and the color labels, and its entry in the final list is updated. A tooltip on the home link, which fills the free space of the bar, points out the scroll effects. The bar is opaque, so it can also stay visible on medium and small screens, where the current one scrolls away. The margins that kept targets below the old bar are reviewed.

## Risks / Trade-offs

- [The stylesheet changes the root element of the page] → limited to pages using the component, in a layer that page styles override, and documented.
- [A page may already use a scroll-state container on its root element] → a page rule for `container` wins over the layer and disables what follows the scrolling direction; document the name to include.
- [`scroll-padding-top` changes which section `SoToc` marks as current] → test both components together.
- [Hiding a header can hide navigation from people who look for it] → off by default, shown again on any upward scroll and on focus.
- [An ancestor with `overflow` other than `visible` changes what the header sticks to] → native behavior of `position: sticky`; document it.
