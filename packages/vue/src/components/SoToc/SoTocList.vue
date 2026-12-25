<script setup lang="ts">
import type { SoTocItem } from './SoToc.types'

defineProps<{ items: SoTocItem[] }>()

defineSlots<{
  label?: (props: { item: SoTocItem }) => unknown
}>()
</script>

<template>
  <ol class="so-toc__list">
    <li v-for="item in items" :key="item.id" class="so-toc__item">
      <a class="so-toc__link" :href="`#${item.id}`">
        <slot name="label" :item="item">{{ item.label }}</slot>
      </a>
      <SoTocList v-if="item.children?.length" :items="item.children">
        <template v-if="$slots.label" #label="scope">
          <slot name="label" v-bind="scope" />
        </template>
      </SoTocList>
    </li>
  </ol>
</template>
