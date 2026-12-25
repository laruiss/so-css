import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import CompatTable from './components/CompatTable.vue'
import CompatWarning from './components/CompatWarning.vue'
import '@so-css/core/all.css'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('CompatTable', CompatTable)
    app.component('CompatWarning', CompatWarning)
  },
} satisfies Theme
