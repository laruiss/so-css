<script setup lang="ts">
import type { SoSelectProps } from './SoSelect.types'
import { useId } from 'vue'

// `class` and `style` go to the root, every other attribute to the native field.
defineOptions({ inheritAttrs: false })

defineProps<SoSelectProps>()

defineSlots<{
  /** Label content, replacing the `label` prop. */
  label?: () => unknown
  /** Hint content, replacing the `hint` prop. */
  hint?: () => unknown
  /** Error content, replacing the `error` prop. */
  error?: () => unknown
}>()

const model = defineModel<string>()

const generatedId = useId()
const messagesId = useId()

function fieldAttributes({ class: _class, style: _style, ...attributes }: Record<string, unknown>): Record<string, unknown> {
  return attributes
}
</script>

<template>
  <div
    class="so-select"
    :class="$attrs.class"
    :style="$attrs.style as string"
  >
    <label class="so-select__label" :for="id ?? generatedId">
      <slot name="label">{{ label }}</slot>
    </label>
    <!-- Without a binding, v-model would clear the native choice: render a field that Vue leaves alone.
         `selected` puts the bound value in server-rendered HTML, which v-model does not do here. -->
    <select
      v-if="'modelValue' in ($.vnode.props ?? {}) || 'model-value' in ($.vnode.props ?? {})"
      v-bind="fieldAttributes($attrs)"
      :id="id ?? generatedId"
      v-model="model"
      class="so-select__field"
      :aria-describedby="hint || error || $slots.hint || $slots.error ? messagesId : undefined"
    >
      <option v-if="placeholder" value="">
        {{ placeholder }}
      </option>
      <template v-for="entry in options" :key="entry.label">
        <optgroup v-if="'options' in entry" :label="entry.label" :disabled="entry.disabled">
          <option v-for="option in entry.options" :key="option.value" :value="option.value" :selected="option.value === model" :disabled="option.disabled">
            {{ option.label }}
          </option>
        </optgroup>
        <option v-else :value="entry.value" :selected="entry.value === model" :disabled="entry.disabled">
          {{ entry.label }}
        </option>
      </template>
    </select>
    <select
      v-else
      v-bind="fieldAttributes($attrs)"
      :id="id ?? generatedId"
      class="so-select__field"
      :aria-describedby="hint || error || $slots.hint || $slots.error ? messagesId : undefined"
    >
      <option v-if="placeholder" value="">
        {{ placeholder }}
      </option>
      <template v-for="entry in options" :key="entry.label">
        <optgroup v-if="'options' in entry" :label="entry.label" :disabled="entry.disabled">
          <option v-for="option in entry.options" :key="option.value" :value="option.value" :disabled="option.disabled">
            {{ option.label }}
          </option>
        </optgroup>
        <option v-else :value="entry.value" :disabled="entry.disabled">
          {{ entry.label }}
        </option>
      </template>
    </select>
    <div v-if="hint || error || $slots.hint || $slots.error" :id="messagesId" class="so-select__messages">
      <p v-if="hint || $slots.hint" class="so-select__hint">
        <slot name="hint">
          {{ hint }}
        </slot>
      </p>
      <p v-if="error || $slots.error" class="so-select__error">
        <slot name="error">
          {{ error }}
        </slot>
      </p>
    </div>
  </div>
</template>
