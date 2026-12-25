import { soCssResolver } from '@so-css/vue/meta'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // so-css relies on modern CSS: keep Vite from rewriting it for older browsers.
  build: { cssTarget: 'esnext' },
  plugins: [
    vue(),
    Components({
      resolvers: [soCssResolver],
      dts: false,
    }),
  ],
})
