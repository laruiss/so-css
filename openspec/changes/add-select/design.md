# Design

## Context

See `proposal.md` for the motivation. The founding decisions apply: no JavaScript logic, one stable engine is enough, and per-component compatibility metadata. `SoTextarea` already settled the message area, the attributes passed to the field and the narrow exception for `v-model`.

Support in stable browsers, from the MDN data installed in the repository:

| Feature | Chromium | Gecko | WebKit | Used for |
| --- | --- | --- | --- | --- |
| `appearance: base-select` | 135 | behind a flag | 27 | Menu |
| `::picker(select)` | 135 | no | 27 | Menu |
| `::picker-icon`, `::checkmark` | 133 | no | 27 | Menu |
| `:user-invalid` | 119 | 88 | 16.5 | Error |

A throwaway prototype was run in the three Playwright engines (Chromium 161, Firefox 162, WebKit 27.2) with server rendering and hydration. The findings below marked "tested" come from it.

## Goals / Non-Goals

**Goals:**

- A field that is correct in the server HTML, before and without any script.
- The same labels, messages and tokens as `SoTextarea`, so that both fit in one form.

**Non-Goals:**

- The same menu in every engine.
- Multiple selection: no stable engine ships a styled menu for it yet.
- Rich options: see D5.

## Decisions

### D1. Options are data

Options are given through an `options` prop, like the `items` of `SoToc`:

```ts
interface SoSelectOption {
  value: string
  label: string
  disabled?: boolean
}

interface SoSelectGroup {
  label: string
  options: SoSelectOption[]
  disabled?: boolean
}
```

The prop accepts options and groups in any order, and groups are not nested, as in HTML.

- **Rejected alternative**: `<option>` elements in a slot. Vue does not mark the bound option as `selected` in the server HTML when options come from a slot (tested), so a page without JavaScript would display and submit the wrong value. With data, the adapter can mark it itself: see D8.

In plain HTML, users write ordinary `<option>` and `<optgroup>` elements.

### D2. No binding without `v-model`

`v-model` with an undefined value deselects every option, so an unbound field would become blank as soon as Vue starts (tested in the three engines). The adapter therefore renders one of two fields: one with `v-model="model"` when the parent passes a value binding, and one without any binding otherwise.

The template tests whether `modelValue` was passed, in `$.vnode.props`, in camel or kebab case. It tests its presence, never its value, so a parent starting from `undefined` still gets a working binding. The expression passes the type check and the check for logic in adapters.

| Approach (tested) | Server HTML | Choice made before hydration, unbound |
| --- | --- | --- |
| Default value computed from the props | correct | lost |
| **Two fields, chosen by presence of the binding** | **correct** | **kept** |
| Separate inner component | wrong when bound | kept |

- **Trade-off**: `$.vnode` is a little-used part of Vue's public instance. Unit tests cover bound, unbound and `undefined` cases, so a change in Vue would be detected.

### D3. Placeholder

`placeholder` renders a first `<option value="">`, outside any group. This is the native pattern that makes `required` work: without it the first real option is selected from the start, and the field can never be invalid. The option stays selectable, so that an optional field can be cleared.

With `v-model`, the parent starts from `''`. Starting from `undefined` leaves the field blank instead of showing the placeholder (tested), which the documentation states.

### D4. The styled menu is an enhancement

Rules for the menu are grouped in `@supports (appearance: base-select)` and apply to both the field and `::picker(select)`. The closed field is styled outside this block and works in the three engines. The menu is declared as an enhancement with `gecko: false`: its absence changes nothing but appearance, so it does not lower engine support or trigger the warning of the documentation.

Firefox is expected to pick up the same rules when it ships the feature.

- **Rejected alternative**: requiring `base-select`. Firefox would be declared unsupported although the field works there.

### D5. Text-only options, no custom button

Labels are plain text. Showing rich content in the closed field requires a `<button>` with `<selectedcontent>` inside the `<select>`. In the prototype, WebKit filled that element with the whole list of options when Vue rendered it, and Vue needs a compiler option to accept it. This can be added later without changing the API described here.

### D6. Attributes and messages

As in `SoTextarea`: `class` and `style` stay on the root, every other attribute goes to the native field, and the hint and error share one element referenced by `aria-describedby`. The `multiple` and `size` attributes are not supported, and the documentation says so.

### D7. Demo

The "Your observation" section starts with "Which phase was it?", using the phases already listed on the page, grouped by whether the Moon is growing or shrinking. The field has no `name` and is outside any form, so that nothing can be submitted. The list of components at the end links to it.

### D8. The chosen option is marked in the template

The prototype was compiled for the server, where Vue marks the option bound by `v-model`. The published package is compiled for the client, and Vue then leaves `v-model` out of the server HTML of a `<select>`: the field showed its placeholder until hydration (found by testing the built package).

Options of the bound field therefore carry `:selected="option.value === model"`. This reads the bound value, which the contract forbade, so the contract and the check for logic gain one exception: this exact comparison, on an `<option>`. It is how HTML writes the value of a `<select>`, and no behavior depends on it. The documentation explains it, in a warning about server-rendered pages.

- **Rejected alternative**: keep the rule and document that the bound value is missing from the server HTML. A form used without JavaScript would submit the wrong value.
- **Rejected alternative**: publish a second build compiled for the server. The rule would stay intact, but every component would need exports per environment.

## Risks / Trade-offs

- [With `v-model`, a choice made before hydration is replaced by the parent's value (tested in the three engines), whereas `SoTextarea` keeps the text] → no solution was found without logic in the adapter; document it, and cover it with a test so that a change of behavior in Vue is noticed. The application can keep the choice by reading the field during setup and setting its value once mounted: documented and tested. Browser storage was considered and rejected: the choice is already in the page, and storing it needs an extra script and can bring back an old choice.
- [Playwright does not drive the native menu of Firefox reliably] → use `selectOption` for value tests in Gecko, and test keyboard use of the open menu in Chromium and WebKit.
- [Native menus on phones differ from desktop ones] → check on the iOS Simulator, and state in the documentation what was and was not checked.
- [A page color scheme could make options unreadable in a native menu] → check light and dark schemes in the three engines.
- [Styling the field could hide it or its focus in forced colors mode] → check with forced colors emulated.
