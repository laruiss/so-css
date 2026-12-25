import type { SoTocItem } from './SoToc.types'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { compareToContract } from '../../../test/contract'
import SoToc from './SoToc.vue'

const flat: SoTocItem[] = [
  { id: 'intro', label: 'Intro' },
  { id: 'api', label: 'API' },
]
const nested: SoTocItem[] = [
  { id: 'intro', label: 'Intro' },
  {
    id: 'api',
    label: 'API',
    children: [
      { id: 'props', label: 'Props' },
      { id: 'slots', label: 'Slots' },
    ],
  },
]

describe('soToc contract', () => {
  it('renders flat items', async () => {
    const { actual, expected } = await compareToContract('so-toc/flat', SoToc, {
      props: { items: flat, label: 'On this page' },
    })
    expect(actual).toBe(expected)
  })

  it('renders nested items as nested lists', async () => {
    const { actual, expected } = await compareToContract('so-toc/nested', SoToc, {
      props: { items: nested, label: 'On this page' },
    })
    expect(actual).toBe(expected)
  })

  it('falls back to a default accessible label', async () => {
    const { actual, expected } = await compareToContract('so-toc/default-label', SoToc, {
      props: {
        items: [
          { id: 'intro', label: 'Intro' },
        ],
      },
    })
    expect(actual).toBe(expected)
  })

  it('renders custom labels at every level, keeping link targets', async () => {
    const items: SoTocItem[] = [
      { id: 'intro', label: 'Intro' },
      {
        id: 'api',
        label: 'API',
        children: [
          { id: 'props', label: 'Props' },
        ],
      },
    ]
    const { actual, expected } = await compareToContract('so-toc/custom-label', SoToc, {
      props: { items, label: 'On this page' },
      slots: {
        label: ({ item }: { item: SoTocItem }) => [
          h('span', { 'aria-hidden': 'true' }, '#'),
          ` ${item.label}`,
        ],
      } as never,
    })
    expect(actual).toBe(expected)
  })
})
