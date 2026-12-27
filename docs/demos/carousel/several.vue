<script setup lang="ts">
import { SoCarousel, SoCarouselSlide } from '@so-css/vue'

const planets = [
  'Mercury',
  'Venus',
  'Earth',
  'Mars',
  'Jupiter',
  'Saturn',
  'Uranus',
  'Neptune',
]
</script>

<template>
  <SoCarousel label="Planets" previous-label="Previous planet" next-label="Next planet" style="--so-carousel-slide-size: 40%">
    <SoCarouselSlide v-for="planet in planets" :key="planet" :label="planet">
      <div style="padding: 1.5rem; border: 1px solid var(--so-border); border-radius: var(--so-radius)">
        {{ planet }}
      </div>
    </SoCarouselSlide>
  </SoCarousel>
</template>
