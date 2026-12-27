import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { compareToContract } from '../../../test/contract'
import SoStickyHeader from './SoStickyHeader.vue'

const slots = {
  default: () => h('a', { href: '/' }, 'My site'),
}

describe('soStickyHeader contract', () => {
  it('renders a header that stays visible by default', async () => {
    const { actual, expected } = await compareToContract('so-sticky-header/default', SoStickyHeader, { slots })
    expect(actual).toBe(expected)
  })

  it('renders another element, hidden while scrolling down', async () => {
    const { actual, expected } = await compareToContract('so-sticky-header/auto-hide', SoStickyHeader, {
      props: { as: 'div', autoHide: true },
      slots,
    })
    expect(actual).toBe(expected)
  })
})
