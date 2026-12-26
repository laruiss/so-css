# theming Specification

## Purpose

Defines how so-css styles are organized in the cascade and how users customize colors, schemes and component appearance through tokens, without fighting specificity.

## Requirements

### Requirement: Library styles live in cascade layers

All so-css styles SHALL be declared inside the cascade layers `so.reset`, `so.tokens` and `so.components`, in that order. No so-css rule SHALL be declared outside these layers, so that any unlayered user rule takes precedence regardless of specificity.

#### Scenario: Unlayered user rule wins over a more specific library rule

- **WHEN** a page loads the so-css stylesheet and a user stylesheet containing an unlayered rule `.so-dialog { background: red }`
- **THEN** the dialog background is red, even though the library rule targeting the same property has higher specificity

#### Scenario: Layer order is declared up front

- **WHEN** the so-css stylesheet is inspected
- **THEN** it declares the layer order `so.reset, so.tokens, so.components` before any layered rule

### Requirement: Palette is derived from a single seed color

The library SHALL expose a global `--so-seed` custom property, and every color token (accent, accent states, surfaces, borders, text) SHALL be computed from it by default. Changing `--so-seed` alone SHALL recolor all components.

#### Scenario: Changing the seed recolors components

- **WHEN** a user sets `--so-seed` to a new color on the root element
- **THEN** the accent, surface and border colors of every so-css component change accordingly, with no other token overridden

#### Scenario: A single derived token can still be overridden

- **WHEN** a user overrides `--so-accent` only
- **THEN** components use the new accent while surfaces and borders keep being derived from `--so-seed`

### Requirement: Component tokens default to global tokens

Each component SHALL expose its own tokens (for example `--so-dialog-bg`) whose default values reference global tokens, so that users can customize one component without affecting others.

#### Scenario: Targeted override of one component

- **WHEN** a user sets `--so-dialog-bg` on the root element
- **THEN** only dialogs use that background, and other components still use the global surface token

### Requirement: Light and dark schemes follow color-scheme

Color tokens SHALL resolve to light or dark values according to the computed `color-scheme` of the element, with no class, attribute or script required. The library SHALL default to following the user's operating system preference.

#### Scenario: Operating system preference

- **WHEN** the user's system is set to dark mode and the page does not set `color-scheme`
- **THEN** so-css components render with their dark values

#### Scenario: Subtree forced to a scheme

- **WHEN** a user sets `color-scheme: dark` on a container inside a light page
- **THEN** so-css components inside that container render with their dark values, and components outside it stay light

### Requirement: Text on accent stays readable

Text rendered on an accent-colored background SHALL use a color that contrasts with that background, computed from the accent itself, so that changing the seed never produces unreadable accent text.

#### Scenario: Light seed color

- **WHEN** a user sets `--so-seed` to a very light color
- **THEN** text on accent backgrounds renders dark rather than white
