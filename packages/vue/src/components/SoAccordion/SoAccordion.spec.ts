import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { compareToContract } from '../../../test/contract'
import SoAccordion from './SoAccordion.vue'

const slots = {
  default: () => 'No.',
}

describe('soAccordion contract', () => {
  it('renders a closed panel', async () => {
    const { actual, expected } = await compareToContract('so-accordion/default', SoAccordion, {
      props: { title: 'Is there a script?' },
      slots,
    })
    expect(actual).toBe(expected)
  })

  it('applies the group name and the initial state', async () => {
    const { actual, expected } = await compareToContract('so-accordion/options', SoAccordion, {
      props: { title: 'Is there a script?', name: 'faq', open: true },
      slots,
    })
    expect(actual).toBe(expected)
  })

  it('accepts a heading as the title', async () => {
    const { actual, expected } = await compareToContract('so-accordion/heading', SoAccordion, {
      slots: {
        ...slots,
        title: () => h('h3', 'Is there a script?'),
      },
    })
    expect(actual).toBe(expected)
  })

  it('leaves the state to the browser after the first render', async () => {
    const wrapper = mount(SoAccordion, {
      props: { title: 'One', open: true },
    })
    const details = wrapper.element as HTMLDetailsElement
    expect(details.open).toBe(true)
    details.open = false
    await wrapper.setProps({ title: 'Two' })
    expect(wrapper.text()).toContain('Two')
    expect(details.open).toBe(false)
  })
})
