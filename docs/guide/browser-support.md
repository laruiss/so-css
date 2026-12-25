# Browser support

so-css is a cutting-edge library. Its components rely on recent platform features instead of JavaScript, and it accepts that some of them work in a single browser engine for now.

## The rule: one stable engine is enough

A component may use a platform feature as soon as **one stable browser engine** ships it:

- **Chromium** (Chrome, Edge, Opera...)
- **Gecko** (Firefox)
- **WebKit** (Safari)

Features only available behind a flag, in a preview channel (Canary, Nightly, Technology Preview) or in an origin trial are never used.

There is no fallback: in a browser that lacks a feature, the component does what the browser can do with it, which may mean it does not work as documented.

## Reading the compatibility tables

Every component page shows a table like this one:

| Engine | Support |
| --- | --- |
| Chromium (Chrome, Edge) | 135+ |
| Gecko (Firefox) | Not supported |
| WebKit (Safari) | 26.2+ |

- A version such as **135+** is the first stable version of that engine in which the component works as documented.
- **Not supported** means at least one feature the component needs has not shipped in that engine yet.

Below the table, the page lists the platform features the component uses. The same data is published in `@so-css/core/compat`, so you can read it from your own tooling.

## Demo warnings

When your browser lacks a feature a component needs, its demo shows a warning listing the missing features. The warning is driven by CSS feature queries (`@supports`), so it is displayed even with JavaScript disabled.

Some HTML features cannot be detected in CSS. For those, the warning tests a CSS feature that shipped alongside them in every engine, and the component page says so.

## Tests

Each component's behavior is tested in Chromium, Firefox and WebKit, but only in the engines its compatibility declaration lists as supported.
