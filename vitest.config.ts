import vue from '@vitejs/plugin-vue'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'
import { accessibleProperties, emulateColorScheme, emulateReducedMotion, isVisibleWithoutJs, mouseClickAt, mouseWheel, serveCrossOrigin } from './test/browser-commands.ts'
import { excludedFor } from './test/engine-filter.ts'

export default defineConfig({
  plugins: [
    vue(),
  ],
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'jsdom',
          include: ['packages/**/*.spec.ts', 'docs/.vitepress/{plugins,theme}/**/*.spec.ts', 'test/**/*.spec.ts'],
          exclude: ['**/node_modules/**', '**/*.browser.spec.ts', 'test/integration/**'],
        },
      },
      {
        test: {
          name: 'integration',
          environment: 'node',
          include: ['test/integration/**/*.spec.ts'],
          testTimeout: 60_000,
        },
      },
      {
        extends: true,
        test: {
          name: 'browser',
          include: ['packages/**/*.browser.spec.ts', 'docs/.vitepress/theme/**/*.browser.spec.ts'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            commands: {
              accessibleProperties,
              emulateColorScheme,
              emulateReducedMotion,
              isVisibleWithoutJs,
              mouseClickAt,
              mouseWheel,
              serveCrossOrigin,
            },
            // Each engine skips the tests of components it does not support.
            instances: (['chromium', 'firefox', 'webkit'] as const).map(browser => ({
              browser,
              exclude: [
                '**/node_modules/**',
                ...excludedFor(browser),
              ],
            })),
          },
        },
      },
    ],
  },
})
