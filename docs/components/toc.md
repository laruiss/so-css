# Toc

A table of contents that highlights the entry of the section in view while you scroll (scroll-spy). The browser tracks the current section: there is no scroll listener and no `IntersectionObserver`.

<CompatWarning component="so-toc" />

<DemoBlock src="toc/basic" part="live" />

The table of contents on this page is a live demo: scroll this page in a supporting browser and watch the highlighted entry follow you.

## How it works

The top-level list of links is a **scroll target group** (`scroll-target-group: auto`). The browser looks at the sections the links point to, determines which one is in view, and matches its link with the `:target-current` pseudo-class. so-css styles that link as the current entry.

Following a link scrolls to its section, smoothly unless the user prefers reduced motion.

## Usage

### Items

This is the code of the table of contents of this page:

<DemoBlock src="toc/basic" part="code" styles="so-toc" />

Each `id` is the id of a section in the page. Children are rendered as a nested list.

### Custom labels

The `label` slot customizes the content of every link, at every level. The link and its target stay the same:

```vue
<SoToc :items="items">
  <template #label="{ item }">
    <span aria-hidden="true">#</span> {{ item.label }}
  </template>
</SoToc>
```

## Accessibility

- The table of contents is a `nav` landmark with an accessible name: the `label` prop, or "Table of contents" by default.
- Links are ordered lists of regular links, so their structure is announced.
- **The current entry is a visual state only.** `:target-current` does not set `aria-current`, and without JavaScript so-css cannot set it either.

What assistive technologies are told about the current entry, as observed in each supported engine:

| Engine | Tested version | Current entry exposed as current? |
| --- | --- | --- |
| Chromium | 161 | No. The current link exposes the same states as the other links (focusable link, no `current` state). |

This is checked by an automated test reading Chromium's accessibility tree, so this table is updated when the behavior changes.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `SoTocItem[]` | required | Entries: `{ id, label, children? }`. |
| `label` | `string` | `'Table of contents'` | Accessible name of the navigation. |

## Tokens

| Token | Default | Description |
| --- | --- | --- |
| `--so-toc-font-size` | `0.875rem` | Font size. |
| `--so-toc-indent` | `0.75rem` | Indentation of nested lists. |
| `--so-toc-indicator-width` | `2px` | Width of the side indicator. |
| `--so-toc-link-color` | `var(--so-text-muted)` | Link color. |
| `--so-toc-link-hover-color` | `var(--so-text)` | Link color on hover. |
| `--so-toc-current-color` | `var(--so-accent)` | Color of the current entry. |
| `--so-toc-current-indicator-color` | `var(--so-accent)` | Side indicator of the current entry. |
| `--so-toc-current-weight` | `600` | Font weight of the current entry. |

## Browser support

<CompatTable component="so-toc" />

<style>
.docs-demo[data-demo="toc/basic"] {
  position: sticky;
  top: calc(var(--vp-nav-height) + 1rem);
  z-index: 4;
  float: right;
  width: 12rem;
  margin: 0 0 1rem 1rem;
  padding: 0.75rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
}
</style>
