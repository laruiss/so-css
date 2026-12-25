# Getting started

so-css is a component library where behavior comes from the web platform itself: modern CSS and native HTML elements. The components contain no JavaScript logic, so they work as soon as the HTML is rendered, before hydration and even with JavaScript disabled.

## Two packages

- `@so-css/core` holds the CSS of every component, the theme tokens and the browser compatibility metadata. It works in plain HTML, with no framework.
- `@so-css/vue` holds thin Vue 3 components that render the markup each component expects.

## A cutting-edge library

so-css uses a platform feature as soon as one stable browser engine ships it. Some components therefore work in a single engine for now. Each component page shows a compatibility table, and demos display a warning when your browser lacks a required feature.

## Next steps

- [Install the packages](./installation)
- [Understand why component state belongs to the DOM](./state-belongs-to-the-dom)
