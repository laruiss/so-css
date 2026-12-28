# Spec Delta

## MODIFIED Requirements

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
