<script setup>
import { SoShapeWrap } from '@so-css/vue'
import { withBase } from 'vitepress'

const lorem = 'Text no longer has to stop at the edge of a rectangle. With CSS shapes, it follows the actual outline of the visual next to it: the opaque area of an image, or a circle, an ellipse or a polygon. Nothing is measured or positioned in JavaScript: the browser lays out each line around the shape, and keeps doing it as the column is resized, the font changes or the text is translated. '
</script>

# ShapeWrap

Text that flows around the actual outline of a visual (the opaque area of an image, or a geometric shape) instead of its rectangular box.

<CompatWarning component="so-shape-wrap" />

::: warning Images must be same-origin or served with CORS
An image outline is only computed for images served **from the same origin** as the page, or **with CORS headers** allowing it. Any other image silently falls back to rectangular wrapping: the image shows, but text wraps around its box.

If you cannot control the image's headers, use a [geometric shape](#geometric-shapes) instead: it needs no image at all.
:::

## Image outline

<div class="demo">
  <SoShapeWrap :src="withBase('/shape-wrap/circle.png')" alt="" margin="1rem">
    <p>{{ lorem.repeat(3) }}</p>
  </SoShapeWrap>
</div>

```vue
<SoShapeWrap src="/images/moon.png" alt="The moon">
  <p>Text flows around the moon…</p>
</SoShapeWrap>
```

A pixel belongs to the outline when its opacity is above `threshold` (0.5 by default). `margin` sets the gap between the outline and the text.

## Geometric shapes

<div class="demo">
  <SoShapeWrap side="end" shape="polygon(100% 0, 100% 100%, 0 100%)" margin="0.5rem">
    <template #visual>
      <div class="triangle" />
    </template>
    <p>{{ lorem.repeat(3) }}</p>
  </SoShapeWrap>
</div>

```vue
<SoShapeWrap side="end" shape="polygon(100% 0, 100% 100%, 0 100%)">
  <template #visual>
    <div class="triangle" />
  </template>
  <p>Text flows along the triangle…</p>
</SoShapeWrap>
```

`shape` accepts `circle()`, `ellipse()`, `polygon()` and `inset()`. It replaces the image outline, so it also works with cross-origin images, and with custom visuals passed in the `visual` slot. Shapes are laid out in the visual's margin box, which includes the `margin` on the text side.

## Sides

The visual floats to the **start** side by default, and to the **end** side with `side="end"`. Both follow the writing direction: in a right-to-left document, `start` is on the right.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | | Image whose opaque area is the outline. Same-origin or CORS-enabled. |
| `alt` | `string` | | Alternative text. Use `""` for a decorative image. |
| `side` | `'start' \| 'end'` | `'start'` | Logical side of the visual. |
| `threshold` | `number \| string` | `0.5` | Opacity above which a pixel belongs to the outline. |
| `margin` | `string` | `1rem` | Gap between the outline and the text. |
| `shape` | `string` | | Geometric outline, replacing the image outline. |

## Slots

| Slot | Description |
| --- | --- |
| default | Content flowing around the visual. |
| `visual` | Custom visual, used instead of an image. |

## Tokens

| Token | Default | Description |
| --- | --- | --- |
| `--so-shape-wrap-threshold` | `0.5` | Set inline by the `threshold` prop. |
| `--so-shape-wrap-margin` | `1rem` | Set inline by the `margin` prop. |
| `--so-shape-wrap-shape` | | Set inline by the `shape` prop. |
| `--so-shape-wrap-visual-max-width` | `50%` | Maximum width of the visual. |

## Plain HTML

```html
<div class="so-shape-wrap" data-side="start">
  <img class="so-shape-wrap__visual" src="/images/moon.png" alt="The moon"
       style="shape-outside: var(--so-shape-wrap-shape, url('/images/moon.png'))">
  <p>Text flows around the moon…</p>
</div>
```

## Browser support

<CompatTable component="so-shape-wrap" />

<style>
.demo { margin: 1rem 0; padding: 1rem; border: 1px solid var(--vp-c-divider); border-radius: 8px; }
.demo p { margin: 0; text-align: justify; }
.demo .so-shape-wrap__visual { width: 180px; }
.triangle { width: 220px; height: 220px; background: var(--vp-c-brand-1); clip-path: polygon(100% 0, 100% 100%, 0 100%); }
</style>
