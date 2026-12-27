# Theming

so-css is themed with CSS custom properties. There is no build step, no preprocessor and no JavaScript involved: change a property, and every component follows.

## Your CSS always wins

All so-css styles live in three cascade layers, declared in this order:

```css
@layer so.reset, so.tokens, so.components;
```

Any rule you write **outside a layer** takes precedence over every so-css rule, whatever their specificity. You never need `!important` or long selectors to override the library:

```css
/* Wins over the library, even though the selector is simple */
.so-dialog {
  border-radius: 0;
}
```

If you put your own styles in layers, declare them after the so-css layers to keep the same behavior.

## With Tailwind CSS

Tailwind CSS 4 also uses layers. Declare their order at the top of your main stylesheet, before any import:

```css
@layer theme, base, so, components, utilities;

@import 'tailwindcss';
@import '@so-css/core/all.css';
```

Tailwind's reset (`base`) then comes before so-css, and its utility classes after. The order of the imports alone cannot do both:

- with so-css first, the reset wins: dialogs, for example, are no longer centered;
- with Tailwind first, utility classes such as `rounded-none` have no effect on the elements styled by so-css.

If you import `all.css` from JavaScript instead, keep the `@layer` line in your main stylesheet and import that stylesheet first.

## One seed color

Every color is derived from a single seed color. Change it, and all components are recolored:

```css
:root {
  --so-seed: oklch(60% 0.18 150);
}
```

`--so-seed` is registered as a `<color>`, so an invalid value is ignored and the default is kept. It can also be animated.

## Global tokens

| Token | Role | Default |
| --- | --- | --- |
| `--so-seed` | Base color all other colors derive from | `oklch(55% 0.15 250)` |
| `--so-accent` | Accent color | the seed |
| `--so-accent-hover` | Accent on hover | accent, darker |
| `--so-accent-active` | Accent when pressed | accent, darker still |
| `--so-on-accent` | Text on accent backgrounds | contrasting color computed from the accent |
| `--so-surface` | Component background | near white / near black, tinted by the seed |
| `--so-surface-raised` | Raised component background | white / dark grey, tinted by the seed |
| `--so-border` | Borders and separators | derived from the seed |
| `--so-text` | Main text | derived from the seed |
| `--so-text-muted` | Secondary text | derived from the seed |
| `--so-radius` | Corner radius | `0.5rem` |
| `--so-space` | Base spacing unit | `1rem` |
| `--so-duration` | Animation duration | `200ms` |
| `--so-easing` | Animation easing | `cubic-bezier(0.2, 0, 0, 1)` |

You can override any derived token on its own. For example, overriding `--so-accent` changes the accent while surfaces, borders and text keep following the seed:

```css
:root {
  --so-accent: crimson;
}
```

`--so-on-accent` is computed from the accent with `contrast-color()`, so text on accent backgrounds stays readable whatever seed or accent you pick.

## Component tokens

Each component also reads its own tokens, documented on its page, such as a background or a radius specific to that component. They fall back to the global tokens when you do not set them, so you can customize one component without touching the others:

```css
:root {
  /* Only this component changes; the others keep --so-surface */
  --so-<component>-bg: white;
}
```

## Light and dark schemes

Colors resolve to a light or a dark value according to the CSS `color-scheme` of each element. By default, so-css sets `color-scheme: light dark` on the root element, so components follow the operating system preference.

Force a scheme for the whole page:

```css
:root {
  color-scheme: dark;
}
```

Or only for part of it, with no class and no script:

```html
<aside style="color-scheme: dark">
  <!-- Components here use their dark values -->
</aside>
```
