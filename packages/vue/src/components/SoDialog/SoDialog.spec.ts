import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { compareToContract } from '../../../test/contract'
import SoDialog from './SoDialog.vue'

describe('soDialog contract', () => {
  it('renders a titled dialog with body and actions', async () => {
    const { actual, expected } = await compareToContract('so-dialog/default', SoDialog, {
      props: { id: 'confirm', title: 'Delete file?' },
      slots: {
        default: () => 'This cannot be undone.',
        actions: () => h('button', { type: 'button', commandfor: 'confirm', command: 'close' }, 'Cancel'),
      },
    })
    expect(actual).toBe(expected)
  })

  it('renders no title, no accessible name reference and no empty actions area when omitted', async () => {
    const { actual, expected } = await compareToContract('so-dialog/minimal', SoDialog, {
      props: { id: 'info' },
      slots: {
        default: () => 'Saved.',
      },
    })
    expect(actual).toBe(expected)
  })

  it('applies the dismissal option and a custom close label', async () => {
    const { actual, expected } = await compareToContract('so-dialog/options', SoDialog, {
      props: { id: 'info', closedby: 'any', closeLabel: 'Fermer' },
      slots: {
        default: () => 'Saved.',
      },
    })
    expect(actual).toBe(expected)
  })

  it('labels the dialog with a title given as a slot', async () => {
    const { actual, expected } = await compareToContract('so-dialog/default', SoDialog, {
      props: { id: 'confirm' },
      slots: {
        title: () => 'Delete file?',
        default: () => 'This cannot be undone.',
        actions: () => h('button', { type: 'button', commandfor: 'confirm', command: 'close' }, 'Cancel'),
      },
    })
    expect(actual).toBe(expected)
  })
})
