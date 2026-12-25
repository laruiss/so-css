import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { compareToContract } from '../../../test/contract'
import SoShapeWrap from './SoShapeWrap.vue'

describe('soShapeWrap contract', () => {
  it('floats an image whose opaque area is the outline', async () => {
    const { actual, expected } = await compareToContract('so-shape-wrap/image', SoShapeWrap, {
      props: { src: '/images/moon.png', alt: 'The moon' },
      slots: {
        default: () => h('p', 'Text flows around the moon.'),
      },
    })
    expect(actual).toBe(expected)
  })

  it('exposes side, threshold, margin and shape', async () => {
    const { actual, expected } = await compareToContract('so-shape-wrap/options', SoShapeWrap, {
      props: {
        src: '/images/moon.png',
        alt: '',
        side: 'end',
        threshold: 0.2,
        margin: '1rem',
        shape: 'circle(50%)',
      },
      slots: {
        default: () => h('p', 'Text flows around a circle.'),
      },
    })
    expect(actual).toBe(expected)
  })

  it('floats a custom visual instead of an image', async () => {
    const { actual, expected } = await compareToContract('so-shape-wrap/custom-visual', SoShapeWrap, {
      props: { shape: 'polygon(0 0, 100% 0, 0 100%)' },
      slots: {
        visual: () => h('svg', { 'width': 120, 'height': 120, 'aria-hidden': 'true' }),
        default: () => h('p', 'Text flows along a triangle.'),
      },
    })
    expect(actual).toBe(expected)
  })
})
