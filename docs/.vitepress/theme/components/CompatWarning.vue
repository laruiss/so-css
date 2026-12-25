<script setup lang="ts">
import type { CompatDeclaration } from '@so-css/core/compat'
import { declarations } from '@so-css/core/compat'
import { computed, h } from 'vue'
import { warningCss } from '../compat'

const props = defineProps<{
  /** Component id, looked up in the published declarations. */
  component?: string
  /** Explicit declaration, used instead of the lookup. */
  declaration?: CompatDeclaration
}>()

const resolved = computed(() => props.declaration ?? (props.component ? declarations[props.component] : undefined))
const css = computed(() => resolved.value
  ? warningCss(resolved.value)
  : '')

/** Raw <style> element: text interpolation would HTML-escape quotes in the CSS. */
function WarningStyle() {
  return h('style', { innerHTML: css.value })
}
</script>

<template>
  <div v-if="resolved" class="compat-warning" role="note" :data-component="resolved.component">
    <WarningStyle />
    <p><strong>Your browser lacks features this component needs.</strong> The demo below may not work as documented.</p>
    <ul>
      <li v-for="feature in resolved.features" :key="feature.id" :data-feature="feature.id">
        Missing: {{ feature.name }}
      </li>
    </ul>
  </div>
</template>
