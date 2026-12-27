<script setup lang="ts">
import { SoStickyHeader } from '@so-css/vue'

const notes = [
  'A halo is a ring of light around the Sun or the Moon. It forms when light crosses ice crystals in thin, high clouds.',
  'A rainbow appears opposite the Sun. Each drop of rain bends light and sends it back, splitting it into colors.',
  'An aurora glows where particles from the Sun meet the upper atmosphere. Green comes from oxygen, about 100 km up.',
  'A moonbow is a rainbow lit by the Moon. It is so faint that most people see it as a white arc.',
  'Airglow is a dim light given off by the atmosphere itself, all night long. Cameras catch it better than eyes.',
]
</script>

<template>
  <div tabindex="0" role="region" aria-label="Page with a header that hides" style="height: 18rem; overflow: auto; border: 1px solid var(--so-border); container: so-scroller / scroll-state">
    <SoStickyHeader as="div" auto-hide>
      <strong>Sky notes</strong>
      <a href="#hiding-while-scrolling-down">Archive</a>
    </SoStickyHeader>
    <div style="padding: 1rem">
      <p v-for="note in notes" :key="note">
        {{ note }}
      </p>
    </div>
  </div>
</template>
