<script setup>
import { SoReadableText } from '@so-css/vue'
</script>

# ReadableText

Text that stays readable on any background, with no script computing colors.

<CompatWarning component="so-readable-text" />

## Two modes

| Mode | Use it when | How it works |
| --- | --- | --- |
| `blend` (default) | The background is unknown or changes: images, gradients, content scrolling underneath. | The text is painted white with `mix-blend-mode: difference`: it turns dark over light areas and light over dark ones. |
| `contrast` | The background is a known color, such as a token or a prop. | The browser picks a text color contrasting with that background, using `contrast-color()`. |

## Blend mode

<DemoBlock src="readable-text/blend" styles="so-readable-text" />

The text blends with everything painted behind it inside its nearest **isolated** ancestor. Put `isolation: isolate` on the container whose content the text should blend with, so the effect does not reach the rest of the page.

### Limitations

Blend mode has two blind spots:

- **Mid-luminance backgrounds give almost no contrast.** White blended with a mid grey gives... a mid grey:

<div class="demo-grey">
  <SoReadableText as="p">Hard to read on mid grey</SoReadableText>
</div>

- **The background decides the text color.** Over a red area, the text turns cyan. You cannot apply a brand color to blend-mode text.

When you know the background color, use contrast mode instead.

## Contrast mode

<DemoBlock src="readable-text/contrast" styles="so-readable-text" />

The element gets the background color, and its text color is computed by the browser to contrast with it. Without a `background`, the surface token is used.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `'blend' \| 'contrast'` | `'blend'` | Readability strategy. |
| `background` | `string` | surface token | Background color in contrast mode. Ignored in blend mode. |
| `as` | `string` | `'span'` | Element to render. |

## Tokens

| Token | Default | Description |
| --- | --- | --- |
| `--so-readable-text-bg` | `var(--so-surface)` | Background in contrast mode. Set inline by the `background` prop. |
| `--so-readable-text-padding` | `0.1em 0.3em` | Padding in contrast mode. |
| `--so-readable-text-radius` | half of `--so-radius` | Corner radius in contrast mode. |

## Browser support

<CompatTable component="so-readable-text" />

<style>
.docs-demo[data-demo^="readable-text/"] { border-radius: 8px; overflow: hidden; }
.docs-demo[data-demo="readable-text/blend"] > div,
.demo-grey { padding: 1.5rem; }
.vp-doc .docs-demo[data-demo="readable-text/blend"] .so-readable-text,
.vp-doc .demo-grey p.so-readable-text { margin: 0; font-size: 2rem; font-weight: 700; line-height: 1.3; }
.demo-grey { margin: 1rem 0; border-radius: 8px; isolation: isolate; background: rgb(128 128 128); }
.docs-demo[data-demo="readable-text/contrast"] { display: flex; flex-wrap: wrap; gap: 0.75rem; padding: 1.5rem; border: 1px solid var(--vp-c-divider); }
</style>
