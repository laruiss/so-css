<script setup lang="ts">
import type { SoShapeWrapProps } from './SoShapeWrap.types'

withDefaults(defineProps<SoShapeWrapProps>(), {
  side: 'start',
})

defineSlots<{
  /** Content flowing around the visual. */
  default?: () => unknown
  /** Custom visual, used instead of an image. */
  visual?: () => unknown
}>()
</script>

<template>
  <div
    class="so-shape-wrap"
    :data-side="side"
    :style="{
      '--so-shape-wrap-threshold': threshold,
      '--so-shape-wrap-margin': margin,
      '--so-shape-wrap-shape': shape,
    }"
  >
    <div v-if="$slots.visual" class="so-shape-wrap__visual">
      <slot name="visual" />
    </div>
    <img
      v-else-if="src"
      class="so-shape-wrap__visual"
      :src="src"
      :alt="alt"
      :style="{ shapeOutside: `var(--so-shape-wrap-shape, url(${JSON.stringify(src)}))` }"
    >
    <slot />
  </div>
</template>
