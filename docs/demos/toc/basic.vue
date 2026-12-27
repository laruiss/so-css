<script setup lang="ts">
import type { SoTocItem } from '@so-css/vue'
import { SoToc } from '@so-css/vue'

const items: SoTocItem[] = [
  { id: 'how-it-works', label: 'How it works' },
  {
    id: 'usage',
    label: 'Usage',
    children: [
      { id: 'items', label: 'Items' },
      { id: 'custom-labels', label: 'Custom labels' },
    ],
  },
  { id: 'accessibility', label: 'Accessibility' },
  { id: 'props', label: 'Props' },
  { id: 'tokens', label: 'Tokens' },
  { id: 'browser-support', label: 'Browser support' },
]
</script>

<template>
  <SoToc :items="items" label="On this page" />
</template>
