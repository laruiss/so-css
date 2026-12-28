# component-contract Specification

## Purpose

Sets the rules shared by every so-css component: a framework-agnostic markup contract that carries all behavior through CSS and native HTML, and the conventions framework adapters follow to render it.

## Requirements

### Requirement: Each component is defined by a framework-agnostic markup contract

Every component SHALL be specified as a markup contract: HTML structure, classes, `data-*` attributes, custom properties and native attributes. Hand-written HTML that follows the contract, with the core stylesheet loaded, SHALL behave exactly like the framework component.

#### Scenario: Plain HTML usage

- **WHEN** a page contains hand-written markup matching a component's contract and loads the core stylesheet, with no framework and no script
- **THEN** the component looks and behaves as documented

#### Scenario: Adapter output matches the contract

- **WHEN** a framework adapter renders a component with a given set of props
- **THEN** the produced markup matches the contract for those props

### Requirement: Components contain no JavaScript behavior

Components SHALL implement all interactive behavior through CSS and native HTML features. Framework adapters SHALL NOT hold internal state, react to state changes, run lifecycle code, call DOM APIs or attach event listeners of their own. The only exception is the value binding of native form fields.

#### Scenario: Interaction before hydration

- **WHEN** a server-rendered page containing so-css components is used before any JavaScript has loaded
- **THEN** every interactive behavior of the components works

#### Scenario: JavaScript disabled

- **WHEN** a page using so-css components is viewed with JavaScript disabled, from server-rendered or static markup
- **THEN** the components behave as documented

### Requirement: Component state belongs to the DOM

Interactive state (open, closed, current item) SHALL be held by native elements and changed through declarative HTML mechanisms. Components SHALL NOT offer props that force or read such state reactively.

#### Scenario: Opening from another element

- **WHEN** a user activates a control that targets a component through a native declarative attribute
- **THEN** the component changes state without any framework code running

### Requirement: Names use the so- prefix

Every class, custom property, cascade layer and framework component name exposed by the library SHALL use the `so` prefix: `.so-<name>` classes, `--so-<name>` custom properties, `so.*` layers and `So<Name>` components.

#### Scenario: Public names

- **WHEN** a user inspects the markup and styles produced by any component
- **THEN** every library class starts with `so-`, every library custom property with `--so-`, and every library layer with `so.`

### Requirement: Finite variants are exposed as data attributes

A prop that selects among a fixed set of variants SHALL be rendered as a `data-*` attribute on the component root, with the variant name as its value.

#### Scenario: Variant prop

- **WHEN** a component with a variant prop is rendered with that prop set to `danger`
- **THEN** its root element carries the corresponding `data-*` attribute with the value `danger`, and users can style it with an attribute selector

### Requirement: Free values are exposed as custom properties

A prop that carries a free-form CSS value (length, color, image) SHALL be rendered as an inline `--so-*` custom property on the component root, with a documented, stable name.

#### Scenario: Value prop

- **WHEN** a component accepting a gap value is rendered with a gap of `2rem`
- **THEN** its root element has an inline style setting the documented `--so-*` custom property to `2rem`

### Requirement: Component styles are usable per component or aggregated

The core package SHALL provide one stylesheet per component plus a tokens stylesheet, and an aggregated stylesheet that includes all of them.

#### Scenario: Aggregated import

- **WHEN** a user imports the aggregated stylesheet only
- **THEN** every component is styled

#### Scenario: Per-component import

- **WHEN** a user imports the tokens stylesheet and the stylesheet of a single component
- **THEN** that component is fully styled, and no other component's styles are included

### Requirement: Components are available as named exports with an auto-import resolver

The Vue package SHALL expose every component as a named export and SHALL NOT require a global plugin installation. It SHALL provide a resolver for automatic component registration that also loads the tokens and component stylesheets of each resolved component.

#### Scenario: Named import

- **WHEN** a user imports a component by name from the Vue package and uses it
- **THEN** it renders, with no global plugin installed

#### Scenario: Auto-import resolver

- **WHEN** a project configures the resolver and a template uses a component without importing it
- **THEN** the component is resolved from the Vue package, and its tokens and component stylesheets are included in the build

#### Scenario: Part of another component

- **WHEN** a template uses a component that is a part of another one, such as a slide of a carousel
- **THEN** it is resolved with the stylesheet of the component it belongs to

#### Scenario: Unrelated names

- **WHEN** the resolver receives a component name that does not start with `So`
- **THEN** it does not resolve it

### Requirement: Form fields may bind their value

A component that wraps a native form field MAY offer the framework's usual two-way value binding. The binding SHALL be passed unchanged to the native field, and no behavior or appearance of the component SHALL depend on it.

#### Scenario: Pass-through only

- **WHEN** an adapter offers a value binding
- **THEN** the bound value is only used as the value of the native field, and the adapter neither transforms nor reads it, except to mark the chosen option of a choice field

#### Scenario: Unbound field

- **WHEN** a form field component is used without a bound value, or with JavaScript disabled
- **THEN** the user can edit it, its documented behavior works, and it is submitted with its form

#### Scenario: Chosen option in server-rendered HTML

- **WHEN** a choice field with a bound value is rendered on the server
- **THEN** the matching option is marked as chosen in the HTML, by comparing its value with the bound value, and nothing else depends on that comparison
