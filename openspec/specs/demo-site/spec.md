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
- **THEN** they find a table of contents, text adapting to its background, text wrapping around shapes, dialogs, disclosure panels, tooltips and a text field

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

### Requirement: Small screens

The demo SHALL be usable on a phone-sized screen without horizontal scrolling.

#### Scenario: Phone width

- **WHEN** the demo is displayed 375 pixels wide
- **THEN** the page does not scroll horizontally

### Requirement: Links between demo and documentation

The demo SHALL link to the documentation and to the source repository from the top of the page, and the documentation SHALL link to the demo from its home page and from the navigation shown on every page.

#### Scenario: From the demo

- **WHEN** a visitor opens the demo
- **THEN** the top of the page has links with explicit names to the documentation and to the repository

#### Scenario: From the documentation

- **WHEN** a visitor is on any page of the documentation
- **THEN** its navigation has a link to the demo

### Requirement: Public availability

The demo and the documentation SHALL be available at public URLs that reflect the current state of the `main` branch.

#### Scenario: Update after a push

- **WHEN** a change to the demo, the documentation or the components is pushed to `main` and builds successfully
- **THEN** the public site is updated without manual action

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
