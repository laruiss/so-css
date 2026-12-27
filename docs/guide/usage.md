# Usage

## Named imports

Import the stylesheet once, then import each component where you use it:

```ts
// main.ts
import '@so-css/core/all.css'
```

```vue
<script setup lang="ts">
import { SoReadableText } from '@so-css/vue'
</script>

<template>
  <SoReadableText mode="contrast" background="navy">
    Hello
  </SoReadableText>
</template>
```

There is no global plugin to install.

## Automatic imports

With [`unplugin-vue-components`](https://github.com/unplugin/unplugin-vue-components), use the resolver from `@so-css/vue/meta`. Components are imported on demand, **and so is their CSS**: only the stylesheets of the components you use end up in your bundle, so you do not import `all.css`.

```ts
// vite.config.ts
import { soCssResolver } from '@so-css/vue/meta'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    vue(),
    Components({
      resolvers: [soCssResolver]
    }),
  ],
})
```

```vue
<template>
  <!-- No import needed: resolved from @so-css/vue, with its CSS -->
  <SoReadableText>Hello</SoReadableText>
</template>
```

## Per-component stylesheets

Without the resolver, you can still load only what you use. Import the tokens, then the stylesheet of each component:

```ts
import '@so-css/core/tokens.css'
import '@so-css/core/so-readable-text.css'
```

## Plain HTML

`@so-css/core` works without any framework. Load the stylesheet and write the markup shown in the "HTML output" tab of each component page:

```html
<link rel="stylesheet" href="/node_modules/@so-css/core/dist/all.css">

<span class="so-readable-text" data-mode="contrast" style="--so-readable-text-bg: navy">
  Hello
</span>
```

The markup of every component is also published as reference files in `@so-css/core/contracts/`.
