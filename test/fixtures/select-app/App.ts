import { SoSelect } from '@so-css/vue'
import { defineComponent, h, ref } from 'vue'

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

/** One bound and one unbound field, and a button causing an unrelated update. */
export default defineComponent(() => {
  const sky = ref<string | undefined>('aurora')
  const updates = ref(0)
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
    h('button', {
      type: 'button',
      onClick: () => { updates.value++ },
    }, 'Update'),
  ])
})
