import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { compareToContract, normalize } from './contract'
import SoPlaceholder from './fixtures/SoPlaceholder.vue'

const dir = resolve(import.meta.dirname, 'fixtures/contracts')

describe('contract helper', () => {
  it('matches an adapter against its contract fixture', async () => {
    const { actual, expected } = await compareToContract('so-placeholder/default', SoPlaceholder, {
      slots: {
        default: () => 'Hello',
      },
      dir,
    })
    expect(actual).toBe(expected)
  })

  it('covers data attributes and inline custom properties', async () => {
    const { actual, expected } = await compareToContract('so-placeholder/with-gap', SoPlaceholder, {
      props: { variant: 'danger', gap: '2rem' },
      slots: {
        default: () => 'Hello',
      },
      dir,
    })
    expect(actual).toBe(expected)
  })

  it('detects a markup difference', async () => {
    const { actual, expected } = await compareToContract('so-placeholder/default', SoPlaceholder, {
      props: { variant: 'danger' },
      slots: {
        default: () => 'Hello',
      },
      dir,
    })
    expect(actual).not.toBe(expected)
  })

  it('ignores attribute order, whitespace and comments', () => {
    expect(normalize('<a  b="1" a="2"><!--x-->  t </a>')).toBe(normalize('<a a="2" b="1">t</a>'))
  })
})
