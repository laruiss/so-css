import { describe, expect, it } from 'vitest'
import { compareToContract } from '../../../test/contract'
import SoReadableText from './SoReadableText.vue'

const slots = {
  default: () => 'Hello',
}

describe('soReadableText contract', () => {
  it.each([
    ['default', {}],
    [
      'heading',
      { as: 'h2' },
    ],
    [
      'contrast',
      { mode: 'contrast', background: 'navy' },
    ],
    [
      'contrast-default-background',
      { mode: 'contrast' },
    ],
  ])('renders the %s contract', async (name, props) => {
    const { actual, expected } = await compareToContract(`so-readable-text/${name}`, SoReadableText, { props, slots })
    expect(actual).toBe(expected)
  })

  it('ignores the background outside contrast mode', async () => {
    const { actual, expected } = await compareToContract('so-readable-text/default', SoReadableText, {
      props: { background: 'navy' },
      slots,
    })
    expect(actual).toBe(expected)
  })
})
