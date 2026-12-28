<script setup lang="ts">
import { SoCarousel, SoCarouselSlide } from '@so-css/vue'

const lights = [
  { name: 'Halo', text: 'A ring around the Sun or the Moon, made by ice crystals in high clouds.' },
  { name: 'Rainbow', text: 'Drops of rain bend light and send it back, opposite the Sun.' },
  { name: 'Aurora', text: 'Particles from the Sun meet the upper atmosphere, about 100 km up.' },
  { name: 'Moonbow', text: 'A rainbow lit by the Moon, so faint that it looks white.' },
]
</script>

<template>
  <SoCarousel label="Lights in the sky">
    <SoCarouselSlide v-for="light in lights" :key="light.name" :label="light.name">
      <div style="height: 100%; padding: 1.5rem; border: 1px solid var(--so-border); border-radius: var(--so-radius)">
        <strong>{{ light.name }}</strong>
        <p>{{ light.text }}</p>
      </div>
    </SoCarouselSlide>
  </SoCarousel>
</template>
