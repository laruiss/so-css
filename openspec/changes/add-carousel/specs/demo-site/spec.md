# Spec Delta

## MODIFIED Requirements

### Requirement: Every component in use

The demo SHALL use each component of the library at least once, as a working part of its content.

#### Scenario: Components present

- **WHEN** a visitor reads the demo
- **THEN** they find a sticky header, a table of contents, a carousel, text adapting to its background, text wrapping around shapes, dialogs, disclosure panels, tooltips, a choice field and a text field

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

#### Scenario: Native menu

- **WHEN** a visitor opens the demo in a browser that cannot style the menu of a choice field
- **THEN** a note next to the field says that the browser shows its own menu, and the field still works

#### Scenario: No raised header

- **WHEN** a visitor opens the demo in a browser that cannot detect that the header is stuck
- **THEN** a note says that it does not look raised, and the header still stays at the top

#### Scenario: No carousel controls

- **WHEN** a visitor opens the demo in a browser that does not generate the buttons and dots of a carousel
- **THEN** a note next to the carousel says so, and that the slides can be scrolled
