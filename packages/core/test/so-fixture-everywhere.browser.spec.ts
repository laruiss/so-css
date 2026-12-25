import { expect, it } from 'vitest'
import { server } from 'vitest/browser'

it('runs on every declared engine', () => {
  expect(['chromium', 'firefox', 'webkit']).toContain(server.browser)
})
