import { SoSelect } from '@so-css/vue'
import { defineComponent, h, onMounted, ref } from 'vue'

const label = 'What did you see?'
const placeholder = 'Choose a phenomenon'
const options = [
  { value: 'halo', label: 'Halo' },
  {
    label: 'At night',
    options: [
      { value: 'aurora', label: 'Aurora' },
    ],
  },
]

/** A bound field, an unbound one, a bound one keeping early choices as documented, and a button causing an unrelated update. */
export default defineComponent(() => {
  const sky = ref<string | undefined>('aurora')
  const updates = ref(0)
  const kept = ref<string | undefined>('aurora')
  const early = typeof document === 'undefined'
    ? undefined
    : (document.getElementById('kept') as HTMLSelectElement | null)?.value
  onMounted(() => {
    if (early !== undefined)
      kept.value = early
  })
  return () => h('form', { 'data-updates': updates.value }, [
    h(SoSelect, {
      label,
      placeholder,
      options,
      'id': 'bound',
      'name': 'bound',
      'modelValue': sky.value,
      'onUpdate:modelValue': (value?: string) => { sky.value = value },
    }),
    h('output', sky.value),
    h(SoSelect, {
      label,
      placeholder,
      options,
      id: 'unbound',
      name: 'unbound',
      hint: `Updated ${updates.value} times`,
    }),
    h(SoSelect, {
      label,
      placeholder,
      options,
      'id': 'kept',
      'name': 'kept',
      'modelValue': kept.value,
      'onUpdate:modelValue': (value?: string) => { kept.value = value },
    }),
    h('output', kept.value),
    h('button', {
      type: 'button',
      onClick: () => { updates.value++ },
    }, 'Update'),
  ])
})
