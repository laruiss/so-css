<script setup lang="ts">
import { SoReadableText } from '@so-css/vue'
</script>

<template>
  <SoReadableText mode="contrast" background="navy">
    On navy
  </SoReadableText>
  <SoReadableText mode="contrast" background="rgb(255 250 200)">
    On pale yellow
  </SoReadableText>
  <SoReadableText mode="contrast" background="crimson">
    On crimson
  </SoReadableText>
  <SoReadableText mode="contrast">
    On the surface token
  </SoReadableText>
</template>
