<script setup>
import { SoDialog } from '@so-css/vue'
</script>

# Dialog

A modal dialog opened and closed by native HTML controls. The browser handles the top layer, focus, Escape and outside clicks: the component has no JavaScript logic.

<CompatWarning component="so-dialog" />

## Demo

<div class="demo">
  <button type="button" class="demo-button" commandfor="demo-dialog" command="show-modal">Delete file</button>
  <button type="button" class="demo-button" commandfor="demo-light" command="show-modal">Light dismiss</button>
</div>

<SoDialog id="demo-dialog" title="Delete file?">
  This file will be permanently deleted. This cannot be undone.
  <template #actions>
    <button type="button" class="demo-button" commandfor="demo-dialog" command="close">Cancel</button>
    <button type="button" class="demo-button demo-button--danger" commandfor="demo-dialog" command="close">Delete</button>
  </template>
</SoDialog>

<SoDialog id="demo-light" title="Light dismiss" closedby="any">
  Click outside this dialog, press Escape or use the close button.
</SoDialog>

## Opening the dialog

The dialog does not take an `open` prop. Any button can open it by targeting its `id` with the `show-modal` command:

```vue
<button type="button" commandfor="confirm" command="show-modal">
  Delete file
</button>

<SoDialog id="confirm" title="Delete file?">
  This cannot be undone.
  <template #actions>
    <button type="button" commandfor="confirm" command="close">Cancel</button>
    <button type="button" commandfor="confirm" command="close">Delete</button>
  </template>
</SoDialog>
```

When it opens, the dialog moves to the top layer, the rest of the page becomes inert, and focus moves into the dialog. See [State belongs to the DOM](../guide/state-belongs-to-the-dom) for why there is no `v-model`.

## Closing the dialog

The dialog closes when the user:

- presses **Escape**;
- activates the built-in **close button**;
- activates any control using `command="close"` on the dialog, or submits a `<form method="dialog">` inside it;
- clicks **outside the dialog**, only with `closedby="any"`.

Focus then returns to the control that opened the dialog.

| `closedby` | Escape | Outside click | Explicit controls |
| --- | --- | --- | --- |
| `closerequest` (default) | yes | no | yes |
| `any` | yes | yes | yes |
| `none` | no | no | yes |

## Animations

Opening fades and slides the dialog in, and fades the backdrop in, using `@starting-style`.

Closing is animated the same way in engines that can keep the dialog in the top layer while it fades out (the `overlay` property, Chromium only for now). Elsewhere, the dialog closes immediately; everything else works the same. This exit animation is an **enhancement**, listed separately in the table below.

All animations are disabled when the user prefers reduced motion.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Id targeted by the controls that open the dialog. |
| `title` | `string` | | Title, also the accessible name of the dialog. |
| `closedby` | `'any' \| 'closerequest' \| 'none'` | `'closerequest'` | How the user can dismiss the dialog. |
| `closeLabel` | `string` | `'Close'` | Accessible name of the close button. |

## Slots

| Slot | Description |
| --- | --- |
| default | Body of the dialog. |
| `title` | Title content, replacing the `title` prop. |
| `actions` | Action buttons, in the footer. The footer is not rendered without them. |

## Tokens

| Token | Default | Description |
| --- | --- | --- |
| `--so-dialog-bg` | `var(--so-surface-raised)` | Background. |
| `--so-dialog-color` | `var(--so-text)` | Text color. |
| `--so-dialog-border-color` | `var(--so-border)` | Border color. |
| `--so-dialog-radius` | `var(--so-radius)` | Corner radius. |
| `--so-dialog-padding` | `var(--so-space)` | Padding of each area. |
| `--so-dialog-max-width` | `min(32rem, 100vw - 2rem)` | Maximum width. |
| `--so-dialog-title-size` | `1.125rem` | Font size of the title. |
| `--so-dialog-backdrop` | `oklch(0% 0 0 / 0.45)` | Backdrop color. |

## Plain HTML

```html
<button type="button" commandfor="confirm" command="show-modal">Delete file</button>

<dialog class="so-dialog" id="confirm" closedby="closerequest" aria-labelledby="confirm-title">
  <header class="so-dialog__header">
    <h2 class="so-dialog__title" id="confirm-title">Delete file?</h2>
    <button class="so-dialog__close" type="button" commandfor="confirm" command="close" aria-label="Close">
      <span aria-hidden="true">×</span>
    </button>
  </header>
  <div class="so-dialog__body">This cannot be undone.</div>
  <footer class="so-dialog__actions">
    <button type="button" commandfor="confirm" command="close">Cancel</button>
  </footer>
</dialog>
```

## Browser support

<CompatTable component="so-dialog" />

Two required features, `commandfor`/`command` and `closedby`, are HTML attributes that CSS cannot detect. The demo warning approximates them with a CSS feature that shipped around the same time.

<style>
.demo { display: flex; flex-wrap: wrap; gap: 0.75rem; margin: 1rem 0; }
.demo-button {
  padding: 0.4rem 0.9rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font: inherit;
  cursor: pointer;
}
.demo-button--danger { border-color: transparent; background: #b91c1c; color: white; }
</style>
