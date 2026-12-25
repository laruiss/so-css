import type { CompatDeclaration } from '@so-css/core/compat'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import fixture from '../../../../packages/core/test/fixtures/compat/so-fixture-chromium-only.json'
import CompatTable from './CompatTable.vue'

const declaration = fixture as CompatDeclaration

describe('compatTable', () => {
  it('renders one row per engine from the declaration', () => {
    const wrapper = mount(CompatTable, {
      props: { declaration },
    })
    expect(wrapper.get('[data-engine="chromium"]').text()).toContain('140+')
    expect(wrapper.get('[data-engine="gecko"]').text()).toContain('Not supported')
    expect(wrapper.get('[data-feature="unknown-feature"]').text()).toBe('Unknown feature')
  })

  it('links to the browser support policy', () => {
    const wrapper = mount(CompatTable, {
      props: { declaration },
    })
    expect(wrapper.get('a[href="/guide/browser-support"]').exists()).toBe(true)
  })

  it('lists enhancements with the engines that support them', () => {
    const wrapper = mount(CompatTable, {
      props: {
        declaration: {
          ...declaration,
          enhancements: [
            {
              id: 'fancy',
              name: 'Fancy effect',
              supports: '(overlay: auto)',
              bcd: ['css.properties.overlay'],
              engines: { chromium: '117', gecko: false, webkit: false },
            },
          ],
        },
      },
    })
    expect(wrapper.get('[data-enhancement="fancy"]').text()).toBe('Fancy effect: Chromium (Chrome, Edge) 117+')
  })

  it('updates when the declaration changes', async () => {
    const wrapper = mount(CompatTable, {
      props: { declaration },
    })
    await wrapper.setProps({
      declaration: {
        ...declaration,
        engines: { ...declaration.engines, gecko: '150' },
      },
    })
    expect(wrapper.get('[data-engine="gecko"]').text()).toContain('150+')
  })
})
