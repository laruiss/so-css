import { expect, it } from 'vitest'
import { server } from 'vitest/browser'

// Its declaration only supports Chromium: this file must never run elsewhere.
it('only runs on Chromium', () => {
  expect(server.browser).toBe('chromium')
})
