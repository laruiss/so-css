# components/dialog Specification

## Purpose

Provides a modal dialog opened and closed declaratively by native HTML controls, with focus handling, dismissal and entry/exit animations provided by the platform rather than script.

## Requirements

### Requirement: Dialog renders a native dialog element with a required id

The component SHALL render a native `dialog` element with the class `so-dialog` and the id given by a required prop, so that controls elsewhere on the page can target it.

#### Scenario: Rendering

- **WHEN** the component is rendered with the id `confirm`
- **THEN** the output is a `dialog` element with class `so-dialog` and id `confirm`, closed by default

### Requirement: Dialog content is organized in title, body and actions

The component SHALL provide a title area, a body area and an actions area. When a title is provided, the dialog SHALL be labelled by it for assistive technologies.

#### Scenario: Title labels the dialog

- **WHEN** the dialog is rendered with the title "Delete file?"
- **THEN** its accessible name is "Delete file?"

#### Scenario: No actions provided

- **WHEN** the dialog is rendered without actions content
- **THEN** no empty actions area is rendered

### Requirement: Dialog opens as a modal from a declarative control

A native button on the page that targets the dialog's id with the show-modal command SHALL open the dialog as a modal, with no script involved.

#### Scenario: Opening

- **WHEN** a user activates a button targeting `confirm` with the show-modal command
- **THEN** the dialog opens in the top layer, the rest of the page becomes inert, and focus moves into the dialog

### Requirement: Dialog closes through native mechanisms

The dialog SHALL close when the user presses Escape, activates its built-in close button, or activates any control inside it that uses the close command or submits a form with the dialog method. On close, focus SHALL return to the control that opened it.

#### Scenario: Escape key

- **WHEN** the dialog is open and the user presses Escape
- **THEN** the dialog closes and focus returns to the opening control

#### Scenario: Built-in close button

- **WHEN** the user activates the dialog's close button
- **THEN** the dialog closes

#### Scenario: Close button is accessible

- **WHEN** the dialog is rendered with default props
- **THEN** its close button has an accessible name, which can be customized

#### Scenario: Action that closes

- **WHEN** an action button inside the dialog uses the close command
- **THEN** activating it closes the dialog

### Requirement: Light dismiss is configurable

The component SHALL accept a dismissal option selecting whether the dialog closes on Escape and outside clicks (`any`), on Escape only (`closerequest`, default), or only through explicit controls (`none`).

#### Scenario: Outside click with light dismiss

- **WHEN** the dialog uses the `any` option and the user clicks the backdrop
- **THEN** the dialog closes

#### Scenario: Outside click without light dismiss

- **WHEN** the dialog uses the default option and the user clicks the backdrop
- **THEN** the dialog stays open

#### Scenario: Explicit controls only

- **WHEN** the dialog uses the `none` option and the user presses Escape
- **THEN** the dialog stays open

### Requirement: Opening is animated in CSS

The dialog and its backdrop SHALL animate when opening, from the hidden state, and SHALL skip this animation when the user prefers reduced motion.

#### Scenario: Animated opening

- **WHEN** the dialog opens and the user has no reduced motion preference
- **THEN** the dialog and its backdrop fade in from their hidden state

#### Scenario: Reduced motion

- **WHEN** a user who prefers reduced motion opens the dialog
- **THEN** it appears without animation

### Requirement: Closing is animated where the engine keeps the dialog in the top layer

In engines that can keep a closing dialog in the top layer during a transition, the dialog and its backdrop SHALL remain visible while an exit animation plays, then be hidden. In other engines, the dialog SHALL close immediately, with no other behavior change. This exit animation SHALL be declared as an engine-limited enhancement, and skipped when the user prefers reduced motion.

#### Scenario: Animated closing in a supporting engine

- **WHEN** an open dialog is closed in an engine that supports keeping it in the top layer during transitions
- **THEN** it remains visible in the top layer while its exit animation plays, then is hidden

#### Scenario: Closing in another engine

- **WHEN** an open dialog is closed in an engine without that support
- **THEN** it is hidden immediately, and focus still returns to the opening control

#### Scenario: Enhancement is declared

- **WHEN** a user reads the dialog's compatibility information
- **THEN** the exit animation is listed as an enhancement with its supporting engines, separately from the required features

### Requirement: Dialog appearance is themeable

The dialog's background, text color, radius, padding, maximum width and backdrop SHALL be controlled by documented `--so-dialog-*` tokens that default to global tokens.

#### Scenario: Backdrop override

- **WHEN** a user sets the documented backdrop token to a semi-transparent black
- **THEN** the backdrop of every open dialog uses that color
