# State belongs to the DOM

so-css components have no JavaScript logic. A direct consequence: **they are uncontrolled**. Their interactive state (open, closed, current item) lives in native HTML elements, not in Vue.

## What changes compared to a classic Vue library

In most Vue libraries, the parent owns the state and the component reacts to it:

```vue
<!-- Classic library: the parent drives the dialog -->
<Modal v-model:open="isOpen" />
```

Under the hood, the component watches `open` and calls `dialog.showModal()`. That is JavaScript logic, which so-css excludes.

With so-css, the browser owns the state, and you act on it declaratively:

```vue
<button commandfor="confirm" command="show-modal">
  Delete file
</button>

<SoDialog id="confirm" title="Delete file?">
  This cannot be undone.
</SoDialog>
```

The button opens the dialog through native attributes. No Vue code runs, which is why it works before hydration and with JavaScript disabled.

## Declarative controls

The platform offers several ways to change a component's state from HTML:

| Mechanism | What it does |
| --- | --- |
| `commandfor` + `command` | A button runs a command (`show-modal`, `close`, `toggle-popover`...) on the element whose id it targets. |
| `interestfor` | A button or link shows a hint while the user hovers or focuses it. |
| `popovertarget` | A button shows, hides or toggles a popover. |
| `<details name="...">` | Disclosure widgets sharing a name behave as an exclusive group. |
| `<form method="dialog">` | Submitting the form closes the enclosing dialog. |
| Links to `#id` | Scrolling to a section updates scroll-driven state such as the current table of contents entry. |

## What you cannot do

Because the state is not held by Vue:

- you cannot **force** a component open or closed through a reactive prop;
- you cannot **read** its state as a reactive value.

This is a deliberate trade-off. In exchange, components never get out of sync with the DOM, focus handling and dismissal are done by the browser, and there is no script to load before the page is interactive.

## Form fields

The text typed or the option chosen in a field is not interface state: it is **your application's data**. Components that wrap a native form field, such as `SoTextarea` and `SoSelect`, therefore accept `v-model`.

This is the only exception, and it is a narrow one:

- the binding is passed unchanged to the native field;
- no behavior or appearance of the component depends on it.

`SoSelect` also compares its options with the bound value, for one purpose: marking the chosen one in the HTML, so that server-rendered pages show and submit it without JavaScript.

Without `v-model`, or with JavaScript disabled, the field works the same and is submitted with its form.

::: warning Before hydration
On a server-rendered page, text typed in a bound `SoTextarea` before hydration is kept, but [an option chosen in a bound `SoSelect` is lost](../components/select#reading-the-value).
:::

## Ids are part of the API

Declarative controls target elements by id. Components that can be targeted, such as `SoDialog` and `SoTooltip`, therefore take a **required** `id` prop: you need to know the id to write the control that points to it.
