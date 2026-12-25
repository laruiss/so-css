# so-css

Component library where behavior comes from modern CSS and native HTML, not JavaScript.

- `@so-css/core`: standalone CSS per component, theme tokens and browser compatibility metadata. Works in plain HTML.
- `@so-css/vue`: thin Vue 3 adapters that render the markup contract of each component, with no internal logic.

Components work before hydration and with JavaScript disabled. Some of them rely on features shipped in a single browser engine: each component documents its compatibility.

## Development

```sh
pnpm install
```

## License

MIT
