<script setup lang="ts">
import type { CompatDeclaration, Engine, EngineSupport } from '@so-css/core/compat'
import { declarations } from '@so-css/core/compat'
import { computed } from 'vue'
import { ENGINE_LABELS } from '../compat'

const props = defineProps<{
  /** Component id, looked up in the published declarations. */
  component?: string
  /** Explicit declaration, used instead of the lookup. */
  declaration?: CompatDeclaration
}>()

const resolved = computed(() => props.declaration ?? (props.component ? declarations[props.component] : undefined))
</script>

<template>
  <div v-if="resolved" class="compat-table">
    <table>
      <thead>
        <tr>
          <th>Engine</th>
          <th>Support</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(support, engine) in resolved.engines" :key="engine" :data-engine="engine">
          <td>{{ ENGINE_LABELS[engine] }}</td>
          <td>{{ support === false ? 'Not supported' : `${support}+` }}</td>
        </tr>
      </tbody>
    </table>
    <p>
      Platform features used (<a href="/guide/browser-support">how to read this table</a>):
    </p>
    <ul>
      <li v-for="feature in resolved.features" :key="feature.id" :data-feature="feature.id">
        {{ feature.name }}
      </li>
    </ul>
    <template v-if="resolved.enhancements?.length">
      <p>Enhancements, applied only where supported (the component works without them):</p>
      <ul>
        <li v-for="enhancement in resolved.enhancements" :key="enhancement.id" :data-enhancement="enhancement.id">
          {{ enhancement.name }}:
          {{ (Object.entries(enhancement.engines) as [Engine, EngineSupport][])
            .filter(([, support]) => support !== false)
            .map(([engine, support]) => `${ENGINE_LABELS[engine]} ${support}+`)
            .join(', ') || 'no engine yet' }}
        </li>
      </ul>
    </template>
  </div>
  <p v-else class="compat-table compat-table--missing">
    No compatibility declaration found for {{ component }}.
  </p>
</template>
