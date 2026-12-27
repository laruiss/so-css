# Spec Delta

## MODIFIED Requirements

### Requirement: Every component in use

The demo SHALL use each component of the library at least once, as a working part of its content.

#### Scenario: Components present

- **WHEN** a visitor reads the demo
- **THEN** they find a sticky header, a table of contents, text adapting to its background, text wrapping around shapes, dialogs, disclosure panels, tooltips, a choice field and a text field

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

#### Scenario: No shadow under the header

- **WHEN** a visitor opens the demo in a browser that cannot detect that the header is stuck
- **THEN** a note says that the shadow is not shown, and the header still stays at the top

### Requirement: Links between demo and documentation

The demo SHALL link to the documentation and to the source repository from the top of the page, and the documentation SHALL link to the demo from its home page and from the navigation shown on every page.

#### Scenario: From the demo

- **WHEN** a visitor opens the demo
- **THEN** the top of the page has links with explicit names to the documentation and to the repository, which stay visible while scrolling

#### Scenario: From the documentation

- **WHEN** a visitor is on any page of the documentation
- **THEN** its navigation has a link to the demo
