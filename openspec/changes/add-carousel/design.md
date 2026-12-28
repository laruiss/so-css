# Design

## Context

See `proposal.md` for the motivation. The founding decisions apply: no JavaScript logic, and one stable engine is enough.

Support in stable browsers, from the MDN data installed in the repository:

| Feature | Chromium | Gecko | WebKit | Used for |
| --- | --- | --- | --- | --- |
| `scroll-snap-type`, `scroll-snap-stop` | 75 | 103 | 15 | Sliding |
| `::scroll-button()` | 135 | no | no | Previous and next |
| `::scroll-marker`, `scroll-marker-group` | 135 | no | no | Dots |
| `scroll-state(scrollable)` | 133 | no | no | Hiding useless controls |

A throwaway prototype was run in the three Playwright engines (Chromium 161, Firefox 162, WebKit 27.2). The findings below marked "tested" come from it.

## Goals / Non-Goals

**Goals:**

- Every slide can be reached in every engine, with touch, a mouse, a trackpad or a keyboard.
- Using the carousel never moves the page or changes its URL.

**Non-Goals:**

- The same controls in every engine.
- Automatic sliding: it has to be pausable, which cannot be done properly without a script.

## Decisions

### D1. Markup

```html
<div class="so-carousel" role="group" aria-label="Moon phases">
  <ul class="so-carousel__slides" role="list" tabindex="0" aria-label="Moon phases"
      data-previous="Previous slide" data-next="Next slide">
    <li class="so-carousel__slide" data-label="New moon">…</li>
  </ul>
</div>
```

- `role="list"` keeps the list semantics that Safari removes with `list-style: none`.
- `tabindex="0"` makes the arrow keys work in every engine, including when slides contain nothing focusable.
- Two components: `SoCarousel` (`label`, `previousLabel`, `nextLabel`) and `SoCarouselSlide` (`label`). All texts can be translated.

### D2. Generated controls

Buttons and dots are pseudo-elements. Their accessible names come from the attributes above, with the alternative text of `content` and `attr()`. Tested in Chromium: names are exposed, buttons are disabled at both ends, right-to-left pages work, and the page and its URL do not change.

- **Rejected alternative**: dots as real links to the slides. They exist in every engine, but a click also scrolled the page by 200 pixels and changed the URL (tested in the three engines), and only Chromium can show the current one.

### D3. Dots exposed as links, not as tabs

`scroll-marker-group` accepts a `tabs` mode, with a single tab stop. In that mode, only the content of the active slide is exposed to assistive technologies, even when two slides are visible (tested). The default `links` mode exposes all slides. Each dot is then a tab stop, so the documentation recommends fewer than ten slides. Activating a dot also moves the starting point of the keyboard to its slide, as a link does: when no slide has a link or a button, the next Tab leaves the carousel (tested in Chrome 159). `tabs` mode would keep focus on the dots, but hiding visible slides from assistive technologies is worse, and the next button keeps focus: this is documented.

### D4. Layout of the controls

- A dot is filled while at least half of its slide is in view, from a view timeline on the slide. The browser only has one current marker, `:target-current`: with three slides in view out of eight, it jumped from the fifth dot to the eighth, as the last three slides come into view together (reported by the user on the demo). The animation is written without the `animation` shorthand: the minifier merged the timeline into it, which Chromium rejects, so no dot was filled in builds. The demo test checks the built CSS.
- The group of dots does not contribute to the height of the carousel in Chromium: it needs an explicit height (tested).
- Dots and buttons have a target of at least 24 by 24 pixels, whatever their visual size.
- With forced colors, backgrounds are replaced, so the filled dots also need a system color (the prototype did not show it).

### D5. Hiding useless controls

When every slide fits, `@container not scroll-state(scrollable: x)` hides the controls. The dots are hidden with `visibility: hidden` and no height or padding, not with `display: none`: with the latter, Chromium shows no current marker when the page loads (tested).

### D6. Engines without generated controls

`@supports not selector(::scroll-button(*))` keeps the native scrollbar and makes slides a little narrower, so that the next one shows at the edge (tested). In Chromium the scrollbar is hidden, as the controls replace it.

There, inner shadows also mark each side where slides are hidden (asked by the user, as macOS and phones hide scrollbars at rest). They are pseudo-elements of the list, positioned from the root, so they stay in place over slides with a background, and they let clicks through. The scroll timeline of the list shows and hides them. A first version had them on the root with `timeline-scope`: it passed in Playwright's WebKit, but Safari 27.3 on iOS found no timeline, so the user saw no shadow. That can only be checked in the simulator or on a device. Scroll timelines are supported from Firefox 159 and Safari 26, and older versions have no shadow. They are white in dark mode, where black does not show.

Where there are shadows, slides stop 1rem after the start of the list (`scroll-padding-inline`), so that the shadow covers the gap and not the slide. Slides are then limited to the width of the carousel minus 3rem, or a full-width slide would be cut on the other side.

Buttons and dots are declared as required features, not as enhancements, as `SoToc` does for its current link: they are controls, not decoration. The documentation therefore shows its warning in Firefox and Safari, with the explanation that sliding still works.

### D7. Width of slides

`--so-carousel-slide-size` sets the width of slides, the full width by default. A value set by the user is used in every engine, within the limit described in D6, so the documentation recommends widths that cut the last visible slide.

The buttons and dots share a row under the slides, which keeps the full width for slides on phones.

### D8. Resolver

`soCssResolver` derives the stylesheet from the component name, so `SoCarouselSlide` would load a stylesheet that does not exist. Components that are parts of another one are listed in the resolver with the stylesheet of their parent.

### D9. Demo

The carousel replaces the grid of the eight phases, with several slides visible on large screens. All the text of the phases stays in the page.

## Risks / Trade-offs

- [Tab moves through slides out of view] → the browser scrolls to the focused element (tested in the three engines); nothing to add.
- [A focused button that becomes disabled at an end loses focus] → the browser keeps its place, and the next Tab goes to the list of slides (tested); documented.
- [Generated controls are recent, and screen readers may differ] → check with VoiceOver, and record what was checked.
- [Slides out of view are easy to miss] → the documentation advises against putting essential content only there.
- [`mandatory` snapping can trap content larger than the view] → slides are never wider than the carousel; height grows with the content.
