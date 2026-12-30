# demo-site Specification

## Purpose

Public demo page that shows the so-css components working together in realistic content, and proves that their behavior needs no JavaScript.

## Requirements

### Requirement: Page without JavaScript

The published demo page SHALL contain no script, inline or external, and all its features SHALL work with JavaScript disabled.

#### Scenario: Published files

- **WHEN** the demo is built for publication
- **THEN** its HTML contains no script element and the demo's own files include no JavaScript

#### Scenario: JavaScript disabled

- **WHEN** a visitor opens the demo with JavaScript disabled in a supporting browser
- **THEN** the content is displayed, the navigation links work and the dialogs open and close

### Requirement: Every component in use

The demo SHALL use each component of the library at least once, as a working part of its content.

#### Scenario: Components present

- **WHEN** a visitor reads the demo
- **THEN** they find a sticky header, a table of contents, a carousel, text adapting to its background, text wrapping around shapes, dialogs, disclosure panels, tooltips, a choice field and a text field

#### Scenario: Table of contents targets

- **WHEN** a visitor follows any link of the table of contents
- **THEN** the page moves to the matching section

### Requirement: Theme controls

The demo SHALL let visitors change its accent color and its color scheme, and follow the system color scheme by default.

#### Scenario: Changing the accent

- **WHEN** a visitor selects another accent
- **THEN** the components and the page take colors derived from it

#### Scenario: Forcing the dark scheme

- **WHEN** a visitor selects the dark scheme while their system uses the light one
- **THEN** the page and its components switch to their dark colors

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

### Requirement: Small screens

The demo SHALL be usable on a phone-sized screen without horizontal scrolling.

#### Scenario: Phone width

- **WHEN** the demo is displayed 375 pixels wide
- **THEN** the page does not scroll horizontally

### Requirement: Links between demo and documentation

The demo SHALL link to the documentation and to the source repository from the top of the page, and the documentation SHALL link to the demo from its home page and from the navigation shown on every page.

#### Scenario: From the demo

- **WHEN** a visitor opens the demo
- **THEN** the top of the page has links with explicit names to the documentation and to the repository, which stay visible while scrolling

#### Scenario: From the documentation

- **WHEN** a visitor is on any page of the documentation
- **THEN** its navigation has a link to the demo

### Requirement: Public availability

The demo and the documentation SHALL be available at public URLs that reflect the current state of the `main` branch.

#### Scenario: Update after a push

- **WHEN** a change to the demo, the documentation or the components is pushed to `main` and builds successfully
- **THEN** the public site is updated without manual action

### Requirement: Text typed in the demo stays on the page

The demo SHALL NOT send or store the text that visitors type or the option they choose, and SHALL tell them so next to the fields.

#### Scenario: Notice

- **WHEN** a visitor reaches the fields of the demo
- **THEN** a visible text says that the choice and the note stay on the page and are lost on reload

#### Scenario: No submission

- **WHEN** a visitor chooses an option, types in the text field and uses the page
- **THEN** no request containing the choice or the text is sent, and neither appears in the URL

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

### Requirement: Phases stop in the middle

The carousel of the phases of the Moon SHALL show the current phase in the middle, with its drawing and its text centered.

#### Scenario: Page load

- **WHEN** a visitor reaches the phases of the Moon
- **THEN** the new moon is in the middle of the carousel, and the edge of a following phase is visible

#### Scenario: Next phase

- **WHEN** a visitor moves to the next phase
- **THEN** it stops in the middle, between the previous one and the following one

### Requirement: The current phase stands out

The carousel of the phases of the Moon SHALL display the phase in the middle larger than its neighbors, in browsers that support it.

#### Scenario: Next phase

- **WHEN** a visitor moves to the next phase
- **THEN** it becomes the largest one, and the previous one shrinks
