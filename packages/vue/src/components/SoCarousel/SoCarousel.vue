<script setup lang="ts">
import type { SoCarouselProps } from './SoCarousel.types'

withDefaults(defineProps<SoCarouselProps>(), {
  previousLabel: 'Previous slide',
  nextLabel: 'Next slide',
})

defineSlots<{
  /** Slides, as `SoCarouselSlide` components. */
  default?: () => unknown
}>()
</script>

<template>
  <div class="so-carousel" role="group" :aria-label="label" :data-centered="centered ? '' : undefined">
    <ul class="so-carousel__slides" role="list" tabindex="0" :aria-label="label" :data-previous="previousLabel" :data-next="nextLabel">
      <slot />
    </ul>
  </div>
</template>
