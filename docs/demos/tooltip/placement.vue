<script setup lang="ts">
import { SoTooltip } from '@so-css/vue'
</script>

<template>
  <button
    type="button"
    interestfor="share-tip"
    aria-describedby="share-tip"
  >
    Share
  </button>
  <SoTooltip id="share-tip" placement="end">
    Copies a link
  </SoTooltip>
</template>
