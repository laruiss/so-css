<script setup lang="ts">
import type { SoReadableTextProps } from './SoReadableText.types'

withDefaults(defineProps<SoReadableTextProps>(), {
  mode: 'blend',
  as: 'span',
})
</script>

<template>
  <component
    :is="as"
    class="so-readable-text"
    :data-mode="mode"
    :style="mode === 'contrast' && background ? { '--so-readable-text-bg': background } : undefined"
  >
    <slot />
  </component>
</template>
