<script setup lang="ts">
import type { SoCarouselSlideProps } from './SoCarousel.types'

defineProps<SoCarouselSlideProps>()

defineSlots<{
  /** Content of the slide. */
  default?: () => unknown
}>()
</script>

<template>
  <li class="so-carousel__slide" :data-label="label">
    <slot />
  </li>
</template>
