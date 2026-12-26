<script setup lang="ts">
import type { SoAccordionProps } from './SoAccordion.types'

defineProps<SoAccordionProps>()

defineSlots<{
  /** Content of the panel. */
  default?: () => unknown
  /** Title content, such as a heading, replacing the `title` prop. */
  title?: () => unknown
}>()
</script>

<template>
  <details class="so-accordion" :name="name" :open="open">
    <summary class="so-accordion__header">
      <slot name="title">
        {{ title }}
      </slot>
    </summary>
    <div class="so-accordion__body">
      <slot />
    </div>
  </details>
</template>
