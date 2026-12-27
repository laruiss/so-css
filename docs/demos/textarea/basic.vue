<script setup lang="ts">
import { SoTextarea } from '@so-css/vue'
</script>

<template>
  <SoTextarea
    label="What did you see?"
    hint="One or two sentences."
    error="Write at least 10 characters."
    name="note"
    required
    minlength="10"
  />
</template>
