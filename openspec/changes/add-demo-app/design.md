# Design

## Context

See `proposal.md` for the motivation. `examples/vue-app` already exists, but its markup and styles are tuned for the assertions of the integration tests. Components contain no logic (D1 of `add-so-css-foundation`), so their rendered HTML is all a page needs.

## Goals / Non-Goals

**Goals:**

- A page worth reading on its own, where the components are not presented as a catalog.
- The setup a user would have: `@so-css/vue` through `soCssResolver`, with no internal import.

**Non-Goals:**

- Replacing the documentation: props, tokens and compatibility tables stay there.
- Remembering the selected theme between visits, which would require a script.

## Decisions

### D1. A separate app

The demo lives in `examples/demo`, next to `examples/vue-app`. Merging both would tie the design of a public page to test fixtures. A page in the VitePress site was rejected too: VitePress hydrates its pages, which would undermine the claim.

### D2. Prerendered, then stripped of its script

The build renders the Vue app to HTML with the server renderer, inserts it in the page built by Vite, then removes the client script. The build fails if the page is empty or still contains a script. In development, the app is mounted normally, to keep hot reload.

- **Rejected alternative**: a static site generator. It would add a dependency for a single page.

### D3. Theme controls in CSS

Accent and color scheme are radio buttons, read from the root element with `:has()`. They change `--so-seed` and `color-scheme`, and everything else follows from the tokens. The accent is lightened in the dark scheme to keep links readable.

### D4. Netlify

`netlify.toml` holds the build command, the published directory and the Node version, so the configuration is versioned. The Netlify site is connected to the GitHub repository, which gives an update on every push to `main` and previews on pull requests.

- **Rejected alternative**: deploying from GitHub Actions with the Netlify CLI. It would require storing a Netlify token in the repository secrets.

## Risks / Trade-offs

- [Netlify builds `main` without waiting for the test workflow] → accepted for a demo: a failed build keeps the previous version online, and pull requests are tested before merging.
- [The section highlight only works in Chromium] → a CSS-only note says so in other browsers.
- [The bar at the top blends with the page and could cover text] → it is only fixed on screens wide enough to leave empty margins.
