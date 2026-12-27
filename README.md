<img src="docs/public/logo.svg" alt="" width="96" height="96">

# so-css

Component library where behavior comes from modern CSS and native HTML, not JavaScript.

- `@so-css/core`: standalone CSS per component, theme tokens and browser compatibility metadata. Works in plain HTML.
- `@so-css/vue`: thin Vue 3 adapters that render the markup contract of each component, with no internal logic.

Components work before hydration and with JavaScript disabled. Some of them rely on features shipped in a single browser engine: each component documents its compatibility.

- [Documentation](https://so-css.netlify.app/)
- [Demo](https://demo-so-css.netlify.app/), a page using every component without any JavaScript

## Development

```sh
pnpm install
pnpm docs:dev     # documentation site with live demos
pnpm demo:dev     # demo app (examples/demo), published on Netlify
pnpm examples:dev # integration test app (examples/vue-app)
pnpm test         # full test suite
```

## License

MIT
