import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    vue(),
  ],
  build: {
    lib: {
      entry: {
        'index': resolve(import.meta.dirname, 'src/index.ts'),
        'meta/index': resolve(import.meta.dirname, 'src/meta/index.ts'),
      },
      formats: ['es'],
    },
    rolldownOptions: {
      external: ['vue', /^@so-css\/core/],
    },
  },
})
