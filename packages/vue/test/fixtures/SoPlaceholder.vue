<script setup lang="ts">
import { useId } from 'vue'

withDefaults(defineProps<{ variant?: 'info' | 'danger', gap?: string }>(), { variant: 'info' })
const id = useId()
</script>

<template>
  <div class="so-placeholder" :data-variant="variant" :style="gap ? { '--so-placeholder-gap': gap } : undefined">
    <span :id="id" class="so-placeholder__label"><slot /></span>
    <p :aria-labelledby="id">
      Described
    </p>
  </div>
</template>
