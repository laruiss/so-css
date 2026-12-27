# Design

## Context

VitePress compiles each Markdown page to a Vue component. It can already highlight code, group blocks in tabs, collapse a block in a native `<details>` element and include a file. It cannot show the HTML that a component renders. See proposal.md for the motivation.

## Goals / Non-Goals

**Goals:**

- One source file per demo: the live result, the Vue code and the HTML cannot diverge.
- Nothing generated is committed.
- No new code in the browser: everything happens at build time.

**Non-Goals:**

- Editable demos or a playground.
- Showing the HTML of every small variant on a page.

## Decisions

### Directives expanded before VitePress

Pages contain a tag, alone on its line, with the stylesheet on request:

```text
<DemoBlock src="accordion/basic" styles="so-accordion" />
<DemoBlock src="accordion/group" />
```

A Vite plugin with `enforce: 'pre'` replaces it with ordinary Markdown: the imported demo and a `::: code-group`. VitePress then does the highlighting, the tabs and the copy buttons. A missing file fails the build.

Alternative considered: runtime Vue components receiving the code as data. They would need their own highlighting and ship more JavaScript.

### HTML rendered by Vue itself

The plugin loads the demo with Vite's `runnerImport` and renders it with `renderToString`. This is the output users get from server rendering, not a transcription. The comments that Vue adds for hydration are removed.

Alternative considered: showing the contract files. They contain `{{id}}` placeholders and keep the control of a dialog or tooltip in a separate file.

### Prettier formats the HTML

Compared on the real output of every demo with js-beautify, which breaks lines inside tags. Prettier has two useful modes, chosen for each demo:

- `ignore` by default. It reads best, but may add a space next to an inline element.
- `css` when text and elements are mixed, as in `the same <code>name</code>.`, where that space would be visible. It would split closing tags elsewhere, such as the links of a table of contents.

### Stylesheets included from the source files

The page includes `packages/core/src/styles/components/<name>.css` itself, with its comments. The published file is equivalent but meant for browsers.

### Stylesheet in a tab of the first demo

The Vue code, the HTML and the CSS are the three layers of a component, so they sit side by side. The stylesheet is the same for every demo of a page: only the first one shows it, in a block of limited height.

Alternative considered: a collapsed block in its own section, tried first. It was far from the markup it styles.

### Tabs that work without a script

VitePress switches tabs with a script, but builds them from radio buttons. A few `:has()` rules in the theme show the selected block, so the tabs work with JavaScript disabled.

### Live demo and code placed apart when needed

The table of contents of the Toc page is sticky and follows the page. `part="live"` and `part="code"` place it at the top and its code in the usage section, still from one file.

### Components keep their own style in the pages

VitePress styles the headings, lists and links of the content, outside any layer, so its rules win over so-css: the table of contents was numbered and underlined, and no longer matched the CSS shown. `all: revert-layer` on the elements of so-css drops those rules.

## Risks / Trade-offs

- [Generated ids look arbitrary, such as `v-0` in Dialog] → a short note on the pages concerned.
- [The tab rules rely on the markup of VitePress, an alpha version] → checked in a browser when VitePress is updated; its own script still switches the tabs.
- [The site follows `main`, so the CSS can be ahead of npm] → already true of the whole documentation.
