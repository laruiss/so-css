# Spec Delta

## MODIFIED Requirements

### Requirement: Every component in use

The demo SHALL use each component of the library at least once, as a working part of its content.

#### Scenario: Components present

- **WHEN** a visitor reads the demo
- **THEN** they find a table of contents, text adapting to its background, text wrapping around shapes, dialogs, disclosure panels, tooltips and a text field

#### Scenario: Table of contents targets

- **WHEN** a visitor follows any link of the table of contents
- **THEN** the page moves to the matching section

### Requirement: Unsupported browsers

The demo SHALL tell visitors when their browser lacks a feature it relies on, and its content SHALL stay readable.

#### Scenario: No current section highlight

- **WHEN** a visitor opens the demo in a browser that cannot highlight the current section
- **THEN** a note next to the table of contents says so, and its links still work

#### Scenario: No tooltips

- **WHEN** a visitor opens the demo in a browser that does not display tooltips
- **THEN** a note next to the controls says so, and tells where to find the same information

#### Scenario: No error message

- **WHEN** a visitor opens the demo in a browser that cannot detect an invalid field after interaction
- **THEN** a note next to the field says that the error message is not shown, and states what is expected

#### Scenario: No height animation

- **WHEN** a visitor opens the demo in a browser that cannot animate the opening of a disclosure panel
- **THEN** a note under the panels says so, and the panels still open and close

## ADDED Requirements

### Requirement: Text typed in the demo stays on the page

The demo SHALL NOT send or store the text that visitors type, and SHALL tell them so next to the field.

#### Scenario: Notice

- **WHEN** a visitor reaches the text field of the demo
- **THEN** a visible text says that the note stays on the page and is lost on reload

#### Scenario: No submission

- **WHEN** a visitor types in the field and uses the page
- **THEN** no request containing the text is sent, and the text does not appear in the URL

### Requirement: Components can be located in the demo

The demo SHALL list every component of the library, with links to the places that use each of them.

#### Scenario: Going to a component

- **WHEN** a visitor follows a link in the description of a component
- **THEN** the page moves to a place where that component is used

### Requirement: Tooltips of the demo are not essential

Any information shown in a tooltip of the demo SHALL also be available elsewhere on the page without a tooltip.

#### Scenario: Browser without tooltips

- **WHEN** a visitor uses a browser that does not display tooltips
- **THEN** they can find the same information in the dialog opened by the control
