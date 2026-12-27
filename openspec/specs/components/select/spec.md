# components/select Specification

## Purpose

Provides a labelled native field to choose one option from a list, with a hint and a validation message, and a menu styled by the browser's own CSS features where they exist.

## Requirements

### Requirement: Select renders a labelled native field

The component SHALL render a root element with the class `so-select` containing a native `select` and a visible label associated with it. The label SHALL be required.

#### Scenario: Accessible name

- **WHEN** the component is rendered with the label "What did you see?"
- **THEN** the label is visible, activating it focuses the field, and the accessible name of the field is "What did you see?"

### Requirement: Options are given as data

The component SHALL render one native option for each entry of a list of values and labels, in order. An entry MAY be a labelled group of options, and options and groups MAY be disabled.

#### Scenario: Options and groups

- **WHEN** the list contains an option followed by a group of two options
- **THEN** the field offers the option, then the two others under the label of their group

#### Scenario: Disabled option

- **WHEN** an option is marked as disabled
- **THEN** it is displayed, and users cannot choose it

### Requirement: Select can show a placeholder

The component SHALL accept an optional placeholder, displayed as long as nothing is chosen and equivalent to an empty value.

#### Scenario: Nothing chosen

- **WHEN** the component is rendered with a placeholder and no value
- **THEN** the field displays the placeholder and its value is empty

#### Scenario: Required field

- **WHEN** a form contains a required field still showing its placeholder and the user submits it
- **THEN** the browser blocks the submission

#### Scenario: No placeholder

- **WHEN** the component is rendered without a placeholder and without a value
- **THEN** the first option that is not disabled is chosen, as in a native field

### Requirement: Native attributes reach the field

Attributes that the component does not define SHALL be applied to the native field rather than to the root element, except `class` and `style`.

#### Scenario: Native attributes

- **WHEN** the component is rendered with a name and `required`
- **THEN** the native field carries these attributes

#### Scenario: Form submission without script

- **WHEN** a user chooses an option and submits the form with JavaScript disabled
- **THEN** the value of the option is submitted under the name of the field

### Requirement: Select can show a hint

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

- **WHEN** a required field shows its placeholder and the user has not interacted with it
- **THEN** the error message is not displayed

#### Scenario: Invalid after interaction

- **WHEN** a user chooses an option of a required field, then the placeholder again, and leaves the field
- **THEN** the error message is displayed

#### Scenario: Corrected value

- **WHEN** the user then chooses an option
- **THEN** the error message is hidden

### Requirement: Error message is only announced when displayed

The error message SHALL be part of the accessible description of the field while it is displayed, and SHALL NOT be part of it while it is hidden.

#### Scenario: Valid field

- **WHEN** the error message is hidden
- **THEN** the accessible description of the field contains the hint only

#### Scenario: Invalid field

- **WHEN** the error message is displayed
- **THEN** the accessible description of the field contains the hint and the error message

### Requirement: Select value can be bound

Framework adapters SHALL allow the value of the field to be bound to application data with the framework's usual mechanism, as defined by the component contract. A bound value SHALL already be chosen in server-rendered HTML.

#### Scenario: Two-way binding in Vue

- **WHEN** a parent binds a value with `v-model` and the user chooses another option
- **THEN** the parent's value is updated, and changing the parent's value updates the field

#### Scenario: Bound value without script

- **WHEN** a page rendered on the server with a bound value is viewed with JavaScript disabled
- **THEN** the field shows the matching option, and submits it with its form

### Requirement: Unbound select stays native

Without a bound value, framework adapters SHALL leave the choice to the native field, including when the framework takes over server-rendered HTML.

#### Scenario: Hydration without interaction

- **WHEN** a server-rendered unbound field is hydrated
- **THEN** it still shows the option displayed before hydration

#### Scenario: Choice made before hydration

- **WHEN** a user chooses an option of an unbound field before hydration
- **THEN** the choice is kept after hydration and after later updates of the page

### Requirement: Limits of value binding are documented

The documentation SHALL state that a choice made in a bound field before hydration is replaced by the application's value, and which initial value shows the placeholder. It SHALL show the limit about hydration in a warning, and explain how an application can keep such a choice.

#### Scenario: Reading about the binding

- **WHEN** a user reads the section of the documentation about `v-model`
- **THEN** it describes both limits, the one about server-rendered pages in a visible warning, and tells to start from an empty string to show the placeholder

#### Scenario: Keeping a choice made before hydration

- **WHEN** an application follows the documented solution and a user chooses an option of a bound field before hydration
- **THEN** the choice is kept after hydration, and the application's value is updated with it

### Requirement: The styled menu is an enhancement

The component SHALL style the open menu, its options and the mark of the chosen option in engines that allow it. In other engines, the native menu SHALL be used, and every other documented behavior SHALL be the same.

#### Scenario: Engine with a customizable menu

- **WHEN** a user opens the field in such an engine
- **THEN** the menu uses the colors, border and radius of the component, and works with the keyboard

#### Scenario: Engine without a customizable menu

- **WHEN** a user opens the field in another engine
- **THEN** the closed field has the style of the component, the native menu opens, and no unsupported-browser warning is shown in the documentation

### Requirement: Select appearance is themable

The component SHALL expose documented `--so-select-*` tokens for the colors, border, error color, radius and padding of the field, and for the background and highlighted option of the menu.

#### Scenario: Overriding a token

- **WHEN** a user sets the border color token of the select
- **THEN** only selects change, and other components keep their colors
