import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { compareToContract } from '../../../test/contract'
import SoTextarea from './SoTextarea.vue'

const label = 'What did you see?'

describe('soTextarea contract', () => {
  it('renders a labelled field without an empty message area', async () => {
    const { actual, expected } = await compareToContract('so-textarea/default', SoTextarea, {
      props: { label },
    })
    expect(actual).toBe(expected)
  })

  it('describes the field with its hint and error, and passes native attributes to it', async () => {
    const props = {
      label,
      hint: 'One or two sentences.',
      error: 'Write a few words.',
      name: 'note',
      required: true,
    }
    const { actual, expected } = await compareToContract('so-textarea/messages', SoTextarea, { props })
    expect(actual).toBe(expected)
  })

  it('accepts slots in place of the text props', async () => {
    const { actual, expected } = await compareToContract('so-textarea/messages', SoTextarea, {
      props: { label: 'Ignored', name: 'note', required: true },
      slots: {
        label: () => label,
        hint: () => 'One or two sentences.',
        error: () => 'Write a few words.',
      },
    })
    expect(actual).toBe(expected)
  })

  it('applies the id, line limits, value, and class on the root', async () => {
    const props = {
      label,
      id: 'note',
      minLines: 2,
      maxLines: 6,
      maxlength: 200,
      class: 'note',
      modelValue: 'A halo',
    }
    const { actual, expected } = await compareToContract('so-textarea/options', SoTextarea, { props })
    expect(actual).toBe(expected)
  })
})

describe('soTextarea value binding', () => {
  it('updates the parent when the user types, and the field when the parent changes', async () => {
    const wrapper = mount(SoTextarea, {
      props: {
        'label': label,
        'modelValue': 'A',
        'onUpdate:modelValue': (modelValue?: string) => wrapper.setProps({ modelValue }),
      },
    })
    const field = wrapper.get('textarea')
    expect(field.element.value).toBe('A')
    await field.setValue('A halo')
    expect(wrapper.props('modelValue')).toBe('A halo')
    await wrapper.setProps({ modelValue: 'Clouds' })
    expect(field.element.value).toBe('Clouds')
  })

  it('stays editable without a bound value', async () => {
    const field = mount(SoTextarea, {
      props: { label },
    }).get('textarea')
    await field.setValue('A halo')
    expect(field.element.value).toBe('A halo')
  })
})
