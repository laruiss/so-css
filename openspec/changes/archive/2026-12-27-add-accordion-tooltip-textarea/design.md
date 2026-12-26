# Design

## Context

See `proposal.md` for the motivation. The founding decisions of `add-so-css-foundation` apply: no JavaScript logic, one stable engine is enough, no fallback, and per-component compatibility metadata.

Support in stable browsers, from the MDN data installed in the repository and tests in the three Playwright engines:

| Feature | Chromium | Gecko | WebKit | Used by |
| --- | --- | --- | --- | --- |
| `<details name>` | 120 | 130 | 17.2 | Accordion |
| `::details-content` | 131 | 143 | 18.4 | Accordion animation |
| `interpolate-size` | 129 | no | no | Accordion animation |
| `popover="hint"` | 151 | 153 | 27.3 | Tooltip |
| `interestfor` | 142 | no | no | Tooltip |
| `position-area` | 129 | 147 | 26 | Tooltip |
| `field-sizing` | 123 | 152 | 26.2 | Textarea |
| `:user-invalid` | 119 | 88 | 16.5 | Textarea |

## Goals / Non-Goals

**Goals:**

- Markup contracts as close as possible to the native elements.
- A rule for form fields that the next ones (Select first) can reuse as is.

**Non-Goals:**

- Controlled accordions or tooltips.
- Replacing a form library: only native constraints are covered.

## Decisions

### D1. Value binding on native form fields

`SoTextarea` uses `defineModel` and passes it to the `<textarea>` with `v-model`. "Open" is interface state and belongs to the DOM, while typed text is application data that Vue code needs. The binding is optional: the field works without it, with a `name` and a form.

The automated check for logic in adapters is extended to accept `defineModel` only when it is bound to a native form field and not used anywhere else.

- **Rejected alternative**: no binding, reading values with `FormData`. The rule would stay intact, but very few Vue projects would use such fields.

### D2. Accordion: one component per panel

`SoAccordion` renders one `<details>`. Panels are grouped by giving them the same `name`, exactly like the native element, and adjacent panels are joined visually with sibling selectors.

- **Rejected alternative**: an `items` array with one named slot per panel, like `SoToc`. It separates titles from contents and makes a single panel awkward. The entries of `SoToc` are plain links, whereas panels hold free content.
- **Independent by default**: automatically closing a panel that someone is reading is often a nuisance, so exclusivity is opt-in.
- **`open` is only an initial value**: Vue only updates an attribute when its bound value changes, so a constant `open` never overrides the user. The documentation advises against binding it to reactive data.

### D3. Accordion animation as an enhancement

The height is animated through `::details-content` and `interpolate-size: allow-keywords`, set on the component only. Engines without `interpolate-size` toggle immediately. It is declared as an enhancement, like the exit animation of `SoDialog`, so the accordion supports the three engines.

### D4. Tooltip: interest invokers

The tooltip is a `popover="hint"` targeted by the `interestfor` attribute of a button or link. In Chromium, this was tested to open on hover and keyboard focus, stay open under the pointer, close on Escape without moving focus, anchor to its control implicitly, and flip when space is missing.

- **Rejected alternative**: `:hover` and `:focus-visible` with anchor positioning. It would work in the three engines, but Escape could not dismiss the tooltip, which WCAG 1.4.13 requires.
- **`aria-describedby` stays in the contract**: Chromium exposes the description without it, but the attribute makes the text available in engines that never show the tooltip.
- `placement` takes `top` (default), `bottom`, `start` or `end`, rendered as `data-placement`.

### D5. Textarea: one described message area

The hint and the error message share a wrapper, and `aria-describedby` points to that wrapper. A hidden element referenced directly by `aria-describedby` is still announced, so pointing to the error itself would announce it on valid fields. Hidden descendants of a visible wrapper are skipped. Both behaviors were confirmed in Chromium's accessibility tree.

The error is revealed by `:has(textarea:user-invalid)`, which only matches after interaction.

### D6. Textarea attributes and height

The adapter disables attribute inheritance and applies the remaining attributes to the native field, so `required`, `minlength`, `name` or `autocomplete` need no dedicated prop. `class` and `style` stay on the root, as for other components. Height uses `field-sizing: content` with limits in `lh` units, set through the minimum and maximum lines.

### D7. Demo

- **Accordion**: a "Common questions" section.
- **Tooltip**: the size of each landmark, on its existing button. The dialog already gives the same information.
- **Textarea**: a "Your observation" section, outside any form and without a `name`, so that nothing can be submitted. Netlify can receive forms without JavaScript, but this would mean collecting visitors' texts for no purpose.

## Risks / Trade-offs

- [The tooltip is invisible outside Chromium] → declared in its compatibility table, warned about in the demo of its page, and its text stays available to assistive technologies.
- [The behavior of `interestfor` on touch screens has not been tested] → check it on a touch device, and document it.
- [Text typed before Vue hydrates a server-rendered field may be replaced by the bound value] → test it, and document the outcome.
- [Only Chromium's accessibility tree can be read by the automated tests] → descriptions are also checked by hand with a screen reader in another engine.
- [An accordion header containing a heading may be announced differently by some screen readers] → document the choice between a plain title and a heading.
