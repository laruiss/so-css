import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { compareToContract } from '../../../test/contract'
import SoCarousel from './SoCarousel.vue'
import SoCarouselSlide from './SoCarouselSlide.vue'

const phases = {
  new: 'New moon',
  first: 'First quarter',
  full: 'Full moon',
  last: 'Last quarter',
}

describe('soCarousel contract', () => {
  it('renders a named list of slides', async () => {
    const { actual, expected } = await compareToContract('so-carousel/default', SoCarousel, {
      props: { label: 'Moon phases' },
      slots: {
        default: () => Object.entries(phases).map(([id, label]) =>
          h(SoCarouselSlide, { label }, () => h('a', { href: `#${id}` }, label))),
      },
    })
    expect(actual).toBe(expected)
  })

  it('renders a centered carousel', async () => {
    const { actual, expected } = await compareToContract('so-carousel/centered', SoCarousel, {
      props: { label: 'Moon phases', centered: true },
      slots: {
        default: () => Object.values(phases).map(label => h(SoCarouselSlide, { label }, () => label)),
      },
    })
    expect(actual).toBe(expected)
  })

  it('renders translated labels', async () => {
    const { actual, expected } = await compareToContract('so-carousel/labels', SoCarousel, {
      props: { label: 'Phases de la Lune', previousLabel: 'Diapositive précédente', nextLabel: 'Diapositive suivante' },
      slots: {
        default: () => h(SoCarouselSlide, { label: 'Nouvelle lune' }, () => 'Nouvelle lune'),
      },
    })
    expect(actual).toBe(expected)
  })
})
