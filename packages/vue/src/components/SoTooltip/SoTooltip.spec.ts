import { describe, expect, it } from 'vitest'
import { compareToContract } from '../../../test/contract'
import SoTooltip from './SoTooltip.vue'

const slots = {
  default: () => 'Saves a draft',
}

describe('soTooltip contract', () => {
  it('renders a hint popover placed on top by default', async () => {
    const { actual, expected } = await compareToContract('so-tooltip/default', SoTooltip, {
      props: { id: 'save-tip' },
      slots,
    })
    expect(actual).toBe(expected)
  })

  it('applies the placement', async () => {
    const { actual, expected } = await compareToContract('so-tooltip/placement', SoTooltip, {
      props: { id: 'save-tip', placement: 'end' },
      slots,
    })
    expect(actual).toBe(expected)
  })
})
