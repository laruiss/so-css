# Carousel

A horizontal list of slides that stops on each slide. The browser does the sliding, and generates the previous and next buttons and the navigation dots from CSS.

<CompatWarning component="so-carousel" />

::: info Without buttons and dots
Only Chromium generates the buttons and dots. In Firefox and Safari, users slide with touch, a trackpad or the arrow keys: the scrollbar is kept, and the edge of the next slide shows that there is more. From Firefox 159 and Safari 26, an inner shadow also marks each side where slides are hidden.
:::

## Demo

<DemoBlock src="carousel/basic" styles="so-carousel" />

The components set no style on the content of slides: borders and spacing are yours.

## Behavior

| Interaction | Result |
| --- | --- |
| Swipe, trackpad or horizontal wheel | Slides move and stop on a slide, without skipping any. |
| <kbd>←</kbd> <kbd>→</kbd> on the list of slides | The previous or next slide comes into place. |
| Previous and next buttons | Same. A button is disabled when there is nothing more on its side. |
| Dots | Their slide comes into view. The dots of the slides in view are filled, or only the one in the middle with `centered`. |
| <kbd>Tab</kbd> to a link in a hidden slide | That slide comes into view. |

Using the carousel never scrolls the page or changes its URL. Movement is animated only for users who do not prefer reduced motion.

With the keyboard, Chromium goes through the dots first, then the buttons, then the list of slides. A button that becomes disabled at an end loses focus, but not its place: the next <kbd>Tab</kbd> goes to the list of slides.

Chromium treats a dot as a link to its slide: once it is activated, focus leaves the dots, and the next <kbd>Tab</kbd> goes to the first link or button of that slide. If there is none, it goes to the next one after it, which can be outside the carousel. To move one slide at a time, use the next button, which keeps focus until the last slide, or the arrow keys on the list of slides.

In right-to-left pages, a single dot is filled even when several slides are in view, and one can be skipped near the end: Chromium does not compute correctly which slides are in view there. Centered carousels are not affected.

## Several slides at once

<DemoBlock src="carousel/several" styles="so-carousel" />

`--so-carousel-slide-size` sets the width of slides. Choose a width that cuts the last visible slide, such as `40%` or `30%`: in browsers without buttons, this is what tells users that there is more.

When every slide fits, the buttons and dots disappear.

## Centered slides

<DemoBlock src="carousel/centered" styles="so-carousel" />

With `centered`, slides stop in the middle of the carousel, including the first and the last, and only the dot of the slide in the middle is filled. Use it for things to look at one by one, such as pictures. Keep the default for cards or articles: `centered` leaves an empty space before the first slide.

- **Center the content of slides too**, for instance with `text-align: center`. Otherwise, a slide without a border looks off center.
- **Set `--so-carousel-slide-size` to a length or a percentage**, not to a keyword such as `max-content`.
- **The buttons and dots stay as soon as there are two slides**, even if all are visible, as each one has to reach the middle.

To make the slide in the middle stand out, set `--so-carousel-side-scale` to the scale of the others, as in this example. They grow and shrink as they slide. Stay at `0.75` or more, or their text gets too small to read. This needs Chromium 135, Firefox 159 or Safari 26: elsewhere, and before Chromium 138 in right-to-left pages, all slides keep their full size.

## Content

- **Do not rely on it for essential information.** Many people never go past the first slides.
- **Keep it under ten slides.** With the keyboard, each dot is one more stop before the rest of the page.
- **Give each slide a short `label`.** It is the accessible name of its dot. It is not displayed, so the slide needs its own visible title.

There is no automatic sliding: moving content must be easy to pause, which cannot be done properly without a script. The carousel does not loop either, and always starts on the first slide.

## Props

### SoCarousel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Accessible name of the carousel. |
| `previousLabel` | `string` | `'Previous slide'` | Accessible name of the previous button. |
| `nextLabel` | `string` | `'Next slide'` | Accessible name of the next button. |
| `centered` | `boolean` | `false` | Stops slides in the middle of the carousel instead of its start. |

### SoCarouselSlide

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Short name of the slide, used by its dot. |

## Slots

| Component | Slot | Description |
| --- | --- | --- |
| `SoCarousel` | `default` | `SoCarouselSlide` components only. |
| `SoCarouselSlide` | `default` | Content of the slide. |

## Tokens

| Token | Default | Description |
| --- | --- | --- |
| `--so-carousel-slide-size` | `100%`, a little less without buttons | Width of slides, limited to the width of the carousel. In browsers with the inner shadows, the limit is 3rem less, to keep the edge of the next slide visible. |
| `--so-carousel-gap` | `var(--so-space)` | Space between slides. |
| `--so-carousel-side-scale` | `1` | With `centered`, scale of the slides that are not in the middle. |
| `--so-carousel-shadow-color` | translucent black, or white in dark mode | Color of the inner shadows, in browsers without buttons. |
| `--so-carousel-button-size` | `2.75rem` | Size of the buttons. |
| `--so-carousel-button-bg` | `var(--so-surface)` | Background of the buttons. |
| `--so-carousel-button-hover-bg` | a mix of surface and text | Background of a hovered button. |
| `--so-carousel-button-color` | `var(--so-text)` | Color of the arrows. |
| `--so-carousel-button-border-color` | `var(--so-text-muted)` | Border of the buttons. |
| `--so-carousel-dot-size` | `0.75rem` | Size of the dots. Their clickable area is 0.75rem larger. |
| `--so-carousel-dot-color` | `var(--so-text-muted)` | Color of the dots. |
| `--so-carousel-dot-current-color` | `var(--so-accent)` | Color of the filled dots. |

## Browser support

<CompatTable component="so-carousel" />

Sliding, the inner shadows, centered slides and the larger slide in the middle were also checked on an iPhone with iOS 27.3. The names of the carousel, its buttons and its dots were checked with VoiceOver on a Mac, in Safari and Chrome.
