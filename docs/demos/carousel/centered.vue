<script setup lang="ts">
import { SoCarousel, SoCarouselSlide } from '@so-css/vue'

const moons = [
  'Io',
  'Europa',
  'Ganymede',
  'Callisto',
  'Titan',
  'Triton',
]
</script>

<template>
  <SoCarousel label="Large moons" previous-label="Previous moon" next-label="Next moon" centered style="--so-carousel-slide-size: 50%; --so-carousel-side-scale: 0.75">
    <SoCarouselSlide v-for="moon in moons" :key="moon" :label="moon">
      <div style="padding: 1.5rem; border: 1px solid var(--so-border); border-radius: var(--so-radius); text-align: center">
        {{ moon }}
      </div>
    </SoCarouselSlide>
  </SoCarousel>
</template>
