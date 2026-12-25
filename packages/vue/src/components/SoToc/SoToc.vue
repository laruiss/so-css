<script setup lang="ts">
import type { SoTocItem, SoTocProps } from './SoToc.types'
import SoTocList from './SoTocList.vue'

withDefaults(defineProps<SoTocProps>(), {
  label: 'Table of contents',
})

defineSlots<{
  /** Custom content of each link. Receives the item. */
  label?: (props: { item: SoTocItem }) => unknown
}>()
</script>

<template>
  <nav class="so-toc" :aria-label="label">
    <SoTocList :items="items">
      <template v-if="$slots.label" #label="scope">
        <slot name="label" v-bind="scope" />
      </template>
    </SoTocList>
  </nav>
</template>
