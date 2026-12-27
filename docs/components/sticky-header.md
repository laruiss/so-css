# StickyHeader

A page header that stays at the top while content scrolls under it. It can look raised once stuck, and leave the view while the page scrolls down, with no scroll listener.

<CompatWarning component="so-sticky-header" />

## Demo

<DemoBlock src="sticky-header/basic" styles="so-sticky-header" />

Scroll inside the frame: the header stays at the top.

In your page, place the component at the top level and leave `as` out: it renders a `<header>`, which assistive technologies announce as the banner of the page. These demos use a `div`, as this page already has a banner.

## Raised look

In Chromium, the header looks raised when it sticks, and flat again when it is released: it gains a shadow and a slightly different background. In the dark scheme, both are lighter than the page, as a black shadow hardly shows there. In both schemes, the background is a little lighter while the page scrolls up. In Firefox and Safari it always looks the same: its background is opaque and its border separates it from the content.

## Hiding while scrolling down

<DemoBlock src="sticky-header/auto-hide" styles="so-sticky-header" />

With `auto-hide`, the header leaves the view while users scroll down, and comes back as soon as they scroll up. It is also shown whenever keyboard focus enters it.

This works in Chromium. In Firefox and Safari, the header stays visible.

The header follows the scrolling direction of the page. In an inner scrolling area, like the frames of these demos, declare that area yourself:

```css
.area {
  overflow: auto;
  container: so-scroller / scroll-state;
}
```

## Height and in-page links

Browsers scroll the target of a link to the very top, where the header would cover it. The component therefore sets `scroll-padding-top` on the root element of the page, from the `--so-sticky-header-height` token.

This token is also the minimum height of the header. Set it on the root element, so that both follow:

```css
:root {
  --so-sticky-header-height: 5rem;
}
```

::: warning Content on several lines
CSS cannot measure the header. If its content wraps, on a phone for example, the header becomes taller than the token and covers the top of link targets. Increase the token for these screens with a media query.
:::

## What it changes on your page

The stylesheet sets two properties on the root element, only on pages using the component:

- `scroll-padding-top`, as described above;
- `container: so-scroller / scroll-state`, to follow the scrolling direction.

Your own styles win over both. If your page already sets `container` on its root element, add `so-scroller` to its names and `scroll-state` to its types, or `auto-hide` and the lighter background on the way up have no effect.

The header sticks to its closest scrolling ancestor, and stops at the end of its parent. If it does not stay at the top, look for an ancestor with `overflow: hidden` or `auto`, or move the header up in the page.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'header'` | Element to render. |
| `autoHide` | `boolean` | `false` | Hides the header while the page scrolls down. |

## Slots

| Slot | Description |
| --- | --- |
| `default` | Content of the header, laid out in a row with space between items. |

## Tokens

| Token | Default | Description |
| --- | --- | --- |
| `--so-sticky-header-height` | `4rem` | Minimum height, and position of link targets. Set it on the root element. |
| `--so-sticky-header-bg` | `var(--so-surface)` | Background. Keep it opaque. |
| `--so-sticky-header-stuck-bg` | `--so-sticky-header-bg` if set, or a light gray, or `var(--so-surface-raised)` in the dark scheme | Background once stuck. Keep it opaque. |
| `--so-sticky-header-up-bg` | the two above if set, or a gray a little lighter than the one above | Background once stuck, while the page scrolls up. Keep it opaque. |
| `--so-sticky-header-color` | `var(--so-text)` | Text color. |
| `--so-sticky-header-border-color` | `var(--so-border)` | Color of the bottom border. |
| `--so-sticky-header-shadow` | soft black, or gray in the dark scheme | Shadow once stuck. |
| `--so-sticky-header-padding` | `0.5rem var(--so-space)` | Padding. |
| `--so-sticky-header-gap` | `0.5rem 1rem` | Space between items. |
| `--so-sticky-header-z-index` | `1` | Stacking order. |

## Browser support

<CompatTable component="so-sticky-header" />

Staying at the top while scrolling and the position of link targets were also checked on an iPhone with iOS 27.3. The banner and its links were checked with VoiceOver in Safari on a Mac.
