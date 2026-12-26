<script setup>
import { SoTooltip } from '@so-css/vue'
</script>

# Tooltip

A short hint attached to a button or a link. The browser shows it on hover and keyboard focus, places it and dismisses it.

<CompatWarning component="so-tooltip" />

::: warning Never put essential information in a tooltip
Tooltips currently only appear in Chromium browsers. In other browsers the control works normally, but nothing is displayed. Whatever the browser, a tooltip should only repeat or complete what the page already says.
:::

## Demo

<div class="tooltip-demo">
  <button type="button" class="demo-button" interestfor="tip-save" aria-describedby="tip-save">Save</button>
  <SoTooltip id="tip-save">Saves a draft</SoTooltip>
  <button type="button" class="demo-button" interestfor="tip-end" aria-describedby="tip-end">Share</button>
  <SoTooltip id="tip-end" placement="end">Copies a link</SoTooltip>
</div>

```vue
<button type="button" interestfor="save-tip" aria-describedby="save-tip">
  Save
</button>

<SoTooltip id="save-tip">
Saves a draft
</SoTooltip>
```

The control targets the tooltip by its `id`, with two attributes:

- `interestfor` shows the tooltip when the user is interested in the control. Only buttons and links accept it.
- `aria-describedby` makes the text available to assistive technologies, including in browsers that never display the tooltip.

## Behavior

| Interaction | Result |
| --- | --- |
| Pointer over the control, or keyboard focus | The tooltip appears after a short delay. |
| Pointer over the tooltip | It stays visible. |
| Long press on a touch screen | The tooltip appears. A normal tap still activates the control. |
| Pointer or focus leaves | It disappears. |
| <kbd>Escape</kbd> | It disappears, and focus stays on the control. |

The delay belongs to the control. Change it with the native `interest-delay` property:

```css
button {
  interest-delay: 200ms;
}
```

## Content

Keep it to a few words, without links or controls: users cannot reach them. If the content needs interaction or formatting, use a [dialog](./dialog).

A tooltip describes a control, it does not name it. An icon button still needs its own accessible name, for example with `aria-label`.

## Placement

The tooltip appears above its control by default. `placement` selects another side, and the opposite one is used when space is missing.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Id targeted by the control. |
| `placement` | `'top' \| 'bottom' \| 'start' \| 'end'` | `'top'` | Preferred side. `start` and `end` follow the writing direction. |

## Tokens

| Token | Default | Description |
| --- | --- | --- |
| `--so-tooltip-bg` | `var(--so-text)` | Background. |
| `--so-tooltip-color` | `var(--so-surface)` | Text color. |
| `--so-tooltip-radius` | half of `--so-radius` | Corner radius. |
| `--so-tooltip-padding` | `0.35em 0.65em` | Padding. |
| `--so-tooltip-gap` | `0.375rem` | Distance to the control. |
| `--so-tooltip-max-width` | `min(20rem, 100vw - 2rem)` | Maximum width. |
| `--so-tooltip-font-size` | `0.875rem` | Font size. |

## Plain HTML

```html
<button type="button" interestfor="save-tip" aria-describedby="save-tip">Save</button>
<span class="so-tooltip" id="save-tip" popover="hint" role="tooltip" data-placement="top">Saves a draft</span>
```

## Browser support

<CompatTable component="so-tooltip" />

In Safari, where the tooltip is not displayed, VoiceOver announces its text with the control. Touch behavior was checked in Chrome on Android.

There is no fallback with `:hover`: it could not be dismissed with Escape, which accessibility guidelines require (WCAG 1.4.13).

<style>
.tooltip-demo { display: flex; flex-wrap: wrap; gap: 0.75rem; margin: 1rem 0; }
.demo-button {
  padding: 0.4rem 0.9rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font: inherit;
  cursor: pointer;
}
</style>
