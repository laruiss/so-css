<script setup>
import { SoTextarea } from '@so-css/vue'
</script>

# Textarea

A labelled multi-line field that grows with its content, with a hint and a native validation message. No script measures the text or watches the value.

<CompatWarning component="so-textarea" />

## Demo

<div class="textarea-demo">
  <SoTextarea label="What did you see?" hint="One or two sentences." error="Write at least 10 characters." required minlength="10" />
</div>

```vue
<SoTextarea
  label="What did you see?"
  hint="One or two sentences."
  error="Write at least 10 characters."
  name="note"
  required
  minlength="10"
/>
```

Type several lines: the field grows. Type a few letters and leave the field: the error appears.

## Reading the value

In a form, give the field a `name`. It is submitted like any native field, even with JavaScript disabled.

In a Vue application, bind the value with `v-model`:

```vue
<script setup>
import { SoTextarea } from '@so-css/vue'
import { ref } from 'vue'

const note = ref('')
</script>

<template>
  <SoTextarea v-model="note" label="What did you see?" />
</template>
```

The binding is passed as is to the native field, and nothing in the component depends on it. On a server-rendered page, text typed before Vue has hydrated the field is kept, and the bound value is updated with it. See [Form fields](../guide/state-belongs-to-the-dom#form-fields).

## Height

The field grows from `minLines` to `maxLines`, then scrolls. Users can also resize it within these limits.

## Validation

The error message appears when the value breaks a native constraint (`required`, `minlength`, `maxlength`), and only after the user has interacted with the field. It disappears as soon as the value is valid again.

- Write one message that covers every constraint of the field: CSS cannot tell which one failed.
- The message is part of the field's description only while it is displayed, so screen readers do not read it on a valid field. This was checked with VoiceOver in Safari.
- Errors found by a server are not supported yet.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Visible label. |
| `modelValue` | `string` | | Value, used by `v-model`. |
| `id` | `string` | generated | Id of the native field. |
| `hint` | `string` | | Help text, always visible. |
| `error` | `string` | | Message displayed when the value is invalid. |
| `minLines` | `number` | `3` | Minimum visible lines. |
| `maxLines` | `number` | `12` | Lines after which the field scrolls. |

Every other attribute and listener (`name`, `required`, `placeholder`, `autocomplete`, `disabled`…) goes to the native field, except `class` and `style`, which stay on the root element.

## Slots

| Slot | Description |
| --- | --- |
| `label` | Label content, replacing the `label` prop. |
| `hint` | Hint content, replacing the `hint` prop. |
| `error` | Error content, replacing the `error` prop. |

## Tokens

| Token | Default | Description |
| --- | --- | --- |
| `--so-textarea-bg` | `var(--so-surface-raised)` | Background of the field. |
| `--so-textarea-color` | `var(--so-text)` | Text color. |
| `--so-textarea-border-color` | `var(--so-text-muted)` | Border color. |
| `--so-textarea-error-color` | red, light or dark | Error message, and border of an invalid field. |
| `--so-textarea-hint-color` | `var(--so-text-muted)` | Hint and placeholder color. |
| `--so-textarea-radius` | `var(--so-radius)` | Corner radius. |
| `--so-textarea-padding` | `0.625rem` | Padding of the field. |
| `--so-textarea-gap` | `0.375rem` | Space between the label, the field and the messages. |
| `--so-textarea-label-weight` | `600` | Font weight of the label. |
| `--so-textarea-message-size` | `0.875rem` | Font size of the hint and the error. |
| `--so-textarea-min-lines` | `3` | Set inline by the `minLines` prop. |
| `--so-textarea-max-lines` | `12` | Set inline by the `maxLines` prop. |

## Plain HTML

```html
<div class="so-textarea">
  <label class="so-textarea__label" for="note">What did you see?</label>
  <textarea class="so-textarea__field" id="note" name="note" required aria-describedby="note-messages"></textarea>
  <div class="so-textarea__messages" id="note-messages">
    <p class="so-textarea__hint">One or two sentences.</p>
    <p class="so-textarea__error">Write a few words.</p>
  </div>
</div>
```

Point `aria-describedby` to the element wrapping both messages, not to the error itself: an element referenced directly is announced even while it is hidden.

## Browser support

<CompatTable component="so-textarea" />

<style>
.textarea-demo { margin: 1rem 0; }
</style>
