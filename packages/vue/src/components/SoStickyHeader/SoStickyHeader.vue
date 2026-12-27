<script setup lang="ts">
import type { SoStickyHeaderProps } from './SoStickyHeader.types'

withDefaults(defineProps<SoStickyHeaderProps>(), {
  as: 'header',
})
</script>

<template>
  <component :is="as" class="so-sticky-header" :data-auto-hide="autoHide ? '' : undefined">
    <div class="so-sticky-header__bar">
      <slot />
    </div>
  </component>
</template>
