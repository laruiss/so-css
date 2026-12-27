import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { compareToContract } from '../../../test/contract'
import SoSelect from './SoSelect.vue'

const label = 'What did you see?'
const placeholder = 'Choose a phenomenon'
const halo = { value: 'halo', label: 'Halo' }
const aurora = { value: 'aurora', label: 'Aurora' }
const options = [halo, aurora]

describe('soSelect contract', () => {
  it('renders a labelled field without an empty message area', async () => {
    const { actual, expected } = await compareToContract('so-select/default', SoSelect, {
      props: { label, options },
    })
    expect(actual).toBe(expected)
  })

  it('describes the field with its hint and error, and passes native attributes to it', async () => {
    const props = {
      label,
      options,
      placeholder,
      hint: 'Pick the closest match.',
      error: 'Choose a phenomenon.',
      name: 'sky',
      required: true,
    }
    const { actual, expected } = await compareToContract('so-select/messages', SoSelect, { props })
    expect(actual).toBe(expected)
  })

  it('accepts slots in place of the text props', async () => {
    const { actual, expected } = await compareToContract('so-select/messages', SoSelect, {
      props: {
        label: 'Ignored',
        options,
        placeholder,
        name: 'sky',
        required: true,
      },
      slots: {
        label: () => label,
        hint: () => 'Pick the closest match.',
        error: () => 'Choose a phenomenon.',
      },
    })
    expect(actual).toBe(expected)
  })

  it('renders groups and disabled options', async () => {
    const props = {
      label,
      placeholder,
      options: [
        halo,
        {
          label: 'At night',
          options: [
            aurora,
            { value: 'airglow', label: 'Airglow', disabled: true },
          ],
        },
        {
          label: 'Too rare',
          options: [
            { value: 'moonbow', label: 'Moonbow' },
          ],
          disabled: true,
        },
      ],
    }
    const { actual, expected } = await compareToContract('so-select/groups', SoSelect, { props })
    expect(actual).toBe(expected)
  })

  it('chooses the bound value in the server HTML, and applies the id, class and style', async () => {
    const props = {
      label,
      placeholder,
      options: [
        halo,
        {
          label: 'At night',
          options: [aurora],
        },
      ],
      id: 'sky',
      name: 'sky',
      class: 'sky',
      style: 'margin: 0',
      modelValue: 'aurora',
    }
    const { actual, expected } = await compareToContract('so-select/value', SoSelect, { props })
    expect(actual).toBe(expected)
  })
})

describe('soSelect value binding', () => {
  it.each(['modelValue', 'model-value'])('updates the parent and the field through %s', async (prop) => {
    const wrapper = mount(SoSelect, {
      props: {
        label,
        options,
        [prop]: 'halo',
        'onUpdate:modelValue': (value?: string) => wrapper.setProps({ [prop]: value }),
      },
    })
    const field = wrapper.get('select')
    expect(field.element.value).toBe('halo')
    await field.setValue('aurora')
    expect(wrapper.props('modelValue')).toBe('aurora')
    await wrapper.setProps({ [prop]: 'halo' })
    expect(field.element.value).toBe('halo')
  })

  it('updates a parent starting from undefined', async () => {
    const wrapper = mount(SoSelect, {
      props: {
        label,
        options,
        'modelValue': undefined,
        'onUpdate:modelValue': (modelValue?: string) => wrapper.setProps({ modelValue }),
      },
    })
    await wrapper.get('select').setValue('aurora')
    expect(wrapper.props('modelValue')).toBe('aurora')
    await wrapper.setProps({ modelValue: 'halo' })
    expect(wrapper.get('select').element.value).toBe('halo')
  })
})

describe('soSelect without a bound value', () => {
  it('shows its placeholder, or its first option', () => {
    expect(mount(SoSelect, {
      props: { label, options, placeholder },
    }).get('select').element.value).toBe('')
    expect(mount(SoSelect, {
      props: { label, options },
    }).get('select').element.value).toBe('halo')
  })

  it('keeps the choice of the user after an unrelated update', async () => {
    const wrapper = mount(SoSelect, {
      props: { label, options, placeholder },
    })
    await wrapper.get('select').setValue('aurora')
    await wrapper.setProps({ hint: 'Pick the closest match.' })
    expect(wrapper.get('select').element.value).toBe('aurora')
  })
})
