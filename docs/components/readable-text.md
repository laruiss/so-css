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

<div class="demo demo-gradient">
  <SoReadableText as="p" class="demo-big">Readable from black to white</SoReadableText>
</div>

```vue
<div class="hero" style="isolation: isolate; background: linear-gradient(90deg, black, white)">
  <SoReadableText as="p">Readable from black to white</SoReadableText>
</div>
```

The text blends with everything painted behind it inside its nearest **isolated** ancestor. Put `isolation: isolate` on the container whose content the text should blend with, so the effect does not reach the rest of the page.

### Limitations

Blend mode has two blind spots:

- **Mid-luminance backgrounds give almost no contrast.** White blended with a mid grey gives... a mid grey:

<div class="demo demo-grey">
  <SoReadableText as="p" class="demo-big">Hard to read on mid grey</SoReadableText>
</div>

- **The background decides the text color.** Over a red area, the text turns cyan. You cannot apply a brand color to blend-mode text.

When you know the background color, use contrast mode instead.

## Contrast mode

<div class="demo demo-row">
  <SoReadableText mode="contrast" background="navy">On navy</SoReadableText>
  <SoReadableText mode="contrast" background="rgb(255 250 200)">On pale yellow</SoReadableText>
  <SoReadableText mode="contrast" background="crimson">On crimson</SoReadableText>
  <SoReadableText mode="contrast">On the surface token</SoReadableText>
</div>

```vue
<SoReadableText mode="contrast" background="navy">
  On navy
</SoReadableText>
```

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

## Plain HTML

```html
<span class="so-readable-text" data-mode="blend">Readable anywhere</span>

<span class="so-readable-text" data-mode="contrast" style="--so-readable-text-bg: navy">
  On navy
</span>
```

## Browser support

<CompatTable component="so-readable-text" />

<style>
.demo { margin: 1rem 0; padding: 1.5rem; border-radius: 8px; isolation: isolate; }
.demo-big { margin: 0; font-size: 2rem; font-weight: 700; }
.demo-gradient { background: linear-gradient(90deg, black, white); }
.demo-grey { background: rgb(128 128 128); }
.demo-row { display: flex; flex-wrap: wrap; gap: 0.75rem; border: 1px solid var(--vp-c-divider); }
</style>
