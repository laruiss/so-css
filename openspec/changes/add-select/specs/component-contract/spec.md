# Spec Delta

## MODIFIED Requirements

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
