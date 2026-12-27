import { createSSRApp } from 'vue'
import App from './App.ts'

// Tests decide when hydration happens.
Object.assign(window, {
  hydrate: () => createSSRApp(App).mount('#app'),
})
