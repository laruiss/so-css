<script setup lang="ts">
import type { SoTooltipProps } from './SoTooltip.types'

withDefaults(defineProps<SoTooltipProps>(), {
  placement: 'top',
})

defineSlots<{
  /** Short text, without links or controls. */
  default?: () => unknown
}>()
</script>

<template>
  <span :id="id" class="so-tooltip" popover="hint" role="tooltip" :data-placement="placement"><slot /></span>
</template>
