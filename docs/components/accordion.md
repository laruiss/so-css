<script setup>
import { SoAccordion } from '@so-css/vue'
</script>

# Accordion

A panel shown or hidden by its header, alone or in a group. It is a native `<details>` element: the browser handles the keyboard, the state and exclusive groups.

<CompatWarning component="so-accordion" />

## Demo

<div class="accordion-demo">
  <SoAccordion title="Does it need a script?" open>No. The browser toggles the panel, even before Vue has loaded.</SoAccordion>
  <SoAccordion title="Can several panels stay open?">Yes, unless you give them the same <code>name</code>.</SoAccordion>
  <SoAccordion title="Can I search in a closed panel?">Chromium opens the panel when it contains the text you look for with the browser's search.</SoAccordion>
</div>

```vue
<SoAccordion title="Does it need a script?" open>
  No. The browser toggles the panel, even before Vue has loaded.
</SoAccordion>

<SoAccordion title="Can several panels stay open?">
  Yes, unless you give them the same <code>name</code>.
</SoAccordion>
```

Each component is one panel. Panels placed next to each other are displayed as a single block, without a wrapper.

## One panel at a time

Panels sharing a `name` form a group: opening one closes the others.

<div class="accordion-demo">
  <SoAccordion name="demo-group" title="First">Opening another panel closes this one.</SoAccordion>
  <SoAccordion name="demo-group" title="Second">Opening another panel closes this one.</SoAccordion>
</div>

```vue
<SoAccordion name="faq" title="First">
…
</SoAccordion>

<SoAccordion name="faq" title="Second">
…
</SoAccordion>
```

Use it sparingly: closing a panel that someone is reading, or wants to compare with another one, is often a nuisance.

## Starting open

`open` sets the **initial** state only. Afterwards the state belongs to the browser, so there is no `v-model` and no event. Do not bind `open` to reactive data: Vue would overwrite the user's choice each time the bound value changes. See [State belongs to the DOM](../guide/state-belongs-to-the-dom).

## Headings

If each panel is a section of the page, put a heading in the `title` slot. It takes the look of the header and stays in the document outline:

```vue
<SoAccordion>
  <template #title>
    <h3>Delivery</h3>
  </template>
  …
</SoAccordion>
```

VoiceOver in Safari announces whether each panel is open or closed. Some screen readers announce the header as a button and ignore the heading inside it. Do not rely on headings as the only way to navigate between panels.

## Animation

The height is animated in engines that can animate to an automatic size (`interpolate-size`). Elsewhere the panel opens and closes at once; everything else works the same. This is an **enhancement**, listed separately in the table below. It is disabled when the user prefers reduced motion.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | | Title of the panel. |
| `name` | `string` | | Group name. Only one panel of a group stays open. |
| `open` | `boolean` | `false` | Whether the panel starts open. |

## Slots

| Slot | Description |
| --- | --- |
| default | Content of the panel. |
| `title` | Title content, replacing the `title` prop. |

## Tokens

| Token | Default | Description |
| --- | --- | --- |
| `--so-accordion-bg` | `var(--so-surface-raised)` | Background. |
| `--so-accordion-color` | `var(--so-text)` | Text color. |
| `--so-accordion-border-color` | `var(--so-border)` | Border and separator color. |
| `--so-accordion-radius` | `var(--so-radius)` | Outer corner radius. |
| `--so-accordion-padding` | `var(--so-space)` | Padding of the header and the content. |
| `--so-accordion-title-weight` | `600` | Font weight of the title. |

## Plain HTML

```html
<details class="so-accordion" name="faq" open>
  <summary class="so-accordion__header">Does it need a script?</summary>
  <div class="so-accordion__body">No.</div>
</details>
```

## Browser support

<CompatTable component="so-accordion" />

<style>
.accordion-demo { margin: 1rem 0; }
</style>
