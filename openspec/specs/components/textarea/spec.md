# components/textarea Specification

## Purpose

Provides a labelled multi-line text field that grows with its content and displays a hint and a validation message, relying on native form behavior only.

## Requirements

### Requirement: Textarea renders a labelled native field

The component SHALL render a root element with the class `so-textarea` containing a native `textarea` and a visible label associated with it. The label SHALL be required.

#### Scenario: Accessible name

- **WHEN** the component is rendered with the label "What did you see?"
- **THEN** the label is visible, activating it focuses the field, and the accessible name of the field is "What did you see?"

### Requirement: Native attributes reach the field

Attributes that the component does not define SHALL be applied to the native field rather than to the root element.

#### Scenario: Native attributes

- **WHEN** the component is rendered with a name, `required` and a maximum length
- **THEN** the native field carries these attributes

#### Scenario: Form submission without script

- **WHEN** a form containing the component is submitted with JavaScript disabled
- **THEN** the text is submitted under the name of the field

### Requirement: Textarea height follows its content

The field SHALL grow and shrink with its text, between a minimum and a maximum number of lines that users can set. Beyond the maximum, the field SHALL scroll.

#### Scenario: Growing

- **WHEN** a user types more lines than the minimum
- **THEN** the field grows so that all lines are visible, up to the maximum

#### Scenario: Maximum reached

- **WHEN** the text exceeds the maximum number of lines
- **THEN** the field keeps its maximum height and scrolls

### Requirement: Textarea can show a hint

The component SHALL accept an optional hint, always visible and exposed as a description of the field.

#### Scenario: Hint

- **WHEN** the component is rendered with a hint
- **THEN** the hint is visible, and it is part of the accessible description of the field

#### Scenario: No hint

- **WHEN** the component is rendered without a hint or an error message
- **THEN** no empty message area is rendered

### Requirement: Error message appears after interaction

The component SHALL accept an error message, displayed only once the user has interacted with the field and its value breaks its native constraints, and hidden once the value is valid again.

#### Scenario: Before interaction

- **WHEN** a required field is displayed empty and the user has not interacted with it
- **THEN** the error message is not displayed

#### Scenario: Invalid after interaction

- **WHEN** a user types in a required field, clears it and leaves it
- **THEN** the error message is displayed

#### Scenario: Corrected value

- **WHEN** the user then enters a valid value
- **THEN** the error message is hidden

### Requirement: Error message is only announced when displayed

The error message SHALL be part of the accessible description of the field while it is displayed, and SHALL NOT be part of it while it is hidden.

#### Scenario: Valid field

- **WHEN** the error message is hidden
- **THEN** the accessible description of the field contains the hint only

#### Scenario: Invalid field

- **WHEN** the error message is displayed
- **THEN** the accessible description of the field contains the hint and the error message

### Requirement: Textarea value can be bound

Framework adapters SHALL allow the value of the field to be bound to application data with the framework's usual mechanism, as defined by the component contract.

#### Scenario: Two-way binding in Vue

- **WHEN** a parent binds a value with `v-model` and the user edits the text
- **THEN** the parent's value is updated, and changing the parent's value updates the field

### Requirement: Textarea appearance is themable

The component SHALL expose documented `--so-textarea-*` tokens for its colors, border, error color, radius, padding and minimum and maximum lines.

#### Scenario: Overriding a token

- **WHEN** a user sets the border color token of the textarea
- **THEN** only textareas change, and other components keep their colors
