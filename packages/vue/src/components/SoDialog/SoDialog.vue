<script setup lang="ts">
import type { SoDialogProps } from './SoDialog.types'
import { useId } from 'vue'

withDefaults(defineProps<SoDialogProps>(), {
  closedby: 'closerequest',
  closeLabel: 'Close',
})

defineSlots<{
  /** Body of the dialog. */
  default?: () => unknown
  /** Title content, replacing the `title` prop. */
  title?: () => unknown
  /** Action buttons, rendered in the footer. */
  actions?: () => unknown
}>()

const titleId = useId()
</script>

<template>
  <dialog
    :id="id"
    class="so-dialog"
    :closedby="closedby"
    :aria-labelledby="title || $slots.title ? titleId : undefined"
  >
    <header class="so-dialog__header">
      <h2 v-if="title || $slots.title" :id="titleId" class="so-dialog__title">
        <slot name="title">
          {{ title }}
        </slot>
      </h2>
      <button class="so-dialog__close" type="button" :commandfor="id" command="close" :aria-label="closeLabel">
        <span aria-hidden="true">×</span>
      </button>
    </header>
    <div class="so-dialog__body">
      <slot />
    </div>
    <footer v-if="$slots.actions" class="so-dialog__actions">
      <slot name="actions" />
    </footer>
  </dialog>
</template>
