import { defineConfig } from 'vitepress'
import { componentDocs } from './plugins/component-docs.ts'

export default defineConfig({
  lang: 'en-US',
  title: 'so-css',
  description: 'Vue components powered by modern CSS and native HTML, with no JavaScript logic.',
  cleanUrls: true,
  head: [
    [
      'link',
      { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml' },
    ],
  ],
  // so-css relies on modern CSS: keep Vite from rewriting it for older browsers.
  vite: {
    build: { cssTarget: 'esnext' },
    plugins: [
      componentDocs(),
    ],
  },
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Components', link: '/components/readable-text' },
      {
        text: 'Demo',
        link: 'https://demo-so-css.netlify.app/',
        target: '_self',
        noIcon: true,
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/laruiss/so-css', ariaLabel: 'so-css on GitHub' },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting started', link: '/guide/getting-started' },
          { text: 'Installation', link: '/guide/installation' },
          { text: 'Usage', link: '/guide/usage' },
          { text: 'State belongs to the DOM', link: '/guide/state-belongs-to-the-dom' },
          { text: 'Theming', link: '/guide/theming' },
          { text: 'Browser support', link: '/guide/browser-support' },
        ],
      },
      {
        text: 'Components',
        items: [
          { text: 'Accordion', link: '/components/accordion' },
          { text: 'Carousel', link: '/components/carousel' },
          { text: 'Dialog', link: '/components/dialog' },
          { text: 'ReadableText', link: '/components/readable-text' },
          { text: 'Select', link: '/components/select' },
          { text: 'ShapeWrap', link: '/components/shape-wrap' },
          { text: 'StickyHeader', link: '/components/sticky-header' },
          { text: 'Textarea', link: '/components/textarea' },
          { text: 'Toc', link: '/components/toc' },
          { text: 'Tooltip', link: '/components/tooltip' },
        ],
      },
    ],
  },
})
