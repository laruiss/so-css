<script setup lang="ts">
import { SoSelect } from '@so-css/vue'

const phenomena = [
  { value: 'other', label: 'Something else' },
  {
    label: 'By day',
    options: [
      { value: 'halo', label: 'Halo' },
      { value: 'rainbow', label: 'Rainbow' },
    ],
  },
  {
    label: 'By night',
    options: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'moonbow', label: 'Moonbow', disabled: true },
    ],
  },
]
</script>

<template>
  <SoSelect label="Phenomenon" :options="phenomena" name="phenomenon" />
</template>
