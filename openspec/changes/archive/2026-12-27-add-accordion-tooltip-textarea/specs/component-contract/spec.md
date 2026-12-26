# Spec Delta

## MODIFIED Requirements

### Requirement: Components contain no JavaScript behavior

Components SHALL implement all interactive behavior through CSS and native HTML features. Framework adapters SHALL NOT hold internal state, react to state changes, run lifecycle code, call DOM APIs or attach event listeners of their own. The only exception is the value binding of native form fields.

#### Scenario: Interaction before hydration

- **WHEN** a server-rendered page containing so-css components is used before any JavaScript has loaded
- **THEN** every interactive behavior of the components works

#### Scenario: JavaScript disabled

- **WHEN** a page using so-css components is viewed with JavaScript disabled, from server-rendered or static markup
- **THEN** the components behave as documented

## ADDED Requirements

### Requirement: Form fields may bind their value

A component that wraps a native form field MAY offer the framework's usual two-way value binding. The binding SHALL be passed unchanged to the native field, and no behavior or appearance of the component SHALL depend on it.

#### Scenario: Pass-through only

- **WHEN** an adapter offers a value binding
- **THEN** the bound value is only used as the value of the native field, and the adapter neither transforms nor reads it

#### Scenario: Unbound field

- **WHEN** a form field component is used without a bound value, or with JavaScript disabled
- **THEN** the user can edit it, its documented behavior works, and it is submitted with its form
