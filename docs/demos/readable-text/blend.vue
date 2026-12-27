<script setup lang="ts">
import { SoReadableText } from '@so-css/vue'
</script>

<template>
  <div
    style="
      isolation: isolate;
      background: linear-gradient(90deg, black, white);
    "
  >
    <SoReadableText as="p">
      Readable from black to white
    </SoReadableText>
  </div>
</template>
