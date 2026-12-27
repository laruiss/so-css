# Installation

## Vue

Install both packages:

```sh
pnpm add @so-css/vue @so-css/core
```

Import the stylesheet once, for example in your application entry point:

```ts
import '@so-css/core/all.css'
```

Then import components by name where you use them.

If your project uses Tailwind CSS, also [declare the order of the layers](./theming#with-tailwind-css).

## Keep your build from rewriting modern CSS

By default, Vite rewrites CSS for widely available browsers. It turns `light-dark()` into a workaround that ignores `color-scheme` on a subtree, for example. so-css targets the latest engines on purpose, so tell your bundler not to lower its CSS:

```ts
// vite.config.ts
export default defineConfig({
  build: { cssTarget: 'esnext' },
})
```

With other bundlers, disable the equivalent CSS syntax lowering (PostCSS presets, Lightning CSS targets...).

## Plain HTML

Install or download `@so-css/core` and load its stylesheet:

```html
<link rel="stylesheet" href="node_modules/@so-css/core/dist/all.css">
```

Then write the markup described on each component page.
