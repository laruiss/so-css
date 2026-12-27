<script setup lang="ts">
import { SoSelect } from '@so-css/vue'

const phenomena = [
  { value: 'halo', label: 'Halo' },
  { value: 'rainbow', label: 'Rainbow' },
  { value: 'aurora', label: 'Aurora' },
]
</script>

<template>
  <SoSelect
    label="What did you see?"
    placeholder="Choose a phenomenon"
    hint="Pick the closest match."
    error="Choose a phenomenon."
    :options="phenomena"
    name="sky"
    required
  />
</template>
