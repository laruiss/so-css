<script setup lang="ts">
import { SoTooltip } from '@so-css/vue'
</script>

<template>
  <button
    type="button"
    interestfor="save-tip"
    aria-describedby="save-tip"
  >
    Save
  </button>
  <SoTooltip id="save-tip">
    Saves a draft
  </SoTooltip>
</template>
