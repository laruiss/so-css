<script setup lang="ts">
import type { SoTextareaProps } from './SoTextarea.types'
import { useId } from 'vue'

// `class` and `style` go to the root, every other attribute to the native field.
defineOptions({ inheritAttrs: false })

defineProps<SoTextareaProps>()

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
    class="so-textarea"
    :class="$attrs.class"
    :style="[{ '--so-textarea-min-lines': minLines, '--so-textarea-max-lines': maxLines }, $attrs.style as string]"
  >
    <label class="so-textarea__label" :for="id ?? generatedId">
      <slot name="label">{{ label }}</slot>
    </label>
    <textarea
      v-bind="fieldAttributes($attrs)"
      :id="id ?? generatedId"
      v-model="model"
      class="so-textarea__field"
      :aria-describedby="hint || error || $slots.hint || $slots.error ? messagesId : undefined"
    />
    <div v-if="hint || error || $slots.hint || $slots.error" :id="messagesId" class="so-textarea__messages">
      <p v-if="hint || $slots.hint" class="so-textarea__hint">
        <slot name="hint">
          {{ hint }}
        </slot>
      </p>
      <p v-if="error || $slots.error" class="so-textarea__error">
        <slot name="error">
          {{ error }}
        </slot>
      </p>
    </div>
  </div>
</template>
