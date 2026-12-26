# components/table-of-contents Specification

## Purpose

Provides a table of contents that links to page sections and highlights the entry of the section currently in view (scroll-spy), with the current entry tracked by the browser instead of script.

## Requirements

### Requirement: Table of contents renders a labelled navigation of nested lists

The component SHALL render a `nav` element with the class `so-toc` and an accessible label, containing an ordered list of links built from a list of items. Each item SHALL have a target id and a label, and MAY have child items rendered as a nested ordered list inside the parent's list item.

#### Scenario: Flat items

- **WHEN** the component is rendered with the items "Intro" (`intro`) and "API" (`api`) and the label "On this page"
- **THEN** the output is a `nav` labelled "On this page", containing an ordered list with two list items whose links point to `#intro` and `#api`

#### Scenario: Nested items

- **WHEN** an item "API" has children "Props" (`props`) and "Slots" (`slots`)
- **THEN** the "API" list item contains a nested ordered list with links to `#props` and `#slots`

#### Scenario: Missing label

- **WHEN** the component is rendered without an accessible label
- **THEN** the navigation still receives a default accessible label

### Requirement: Item labels can be customized

The component SHALL let users customize how each item's label is rendered while keeping the list structure and link targets unchanged.

#### Scenario: Custom label rendering

- **WHEN** a user provides custom label content that adds an icon before each label
- **THEN** each link contains the icon and the label, and still points to its item's target

### Requirement: The entry of the section in view is highlighted

The link whose target section is currently in view SHALL be visually distinguished from the other links, and the highlight SHALL move as the user scrolls, with the current link determined by the browser and no script running.

#### Scenario: Scrolling to a section

- **WHEN** the user scrolls the page until the `api` section is the one in view
- **THEN** the link to `#api` is highlighted and no other link is

#### Scenario: Following a link

- **WHEN** the user activates the link to `#props`
- **THEN** the page scrolls to the `props` section and that link becomes highlighted

#### Scenario: Highlight style is themeable

- **WHEN** a user overrides the documented current-entry tokens
- **THEN** the highlighted link uses the new style

### Requirement: Scrolling respects reduced motion

Smooth scrolling triggered by the table of contents SHALL be disabled when the user prefers reduced motion.

#### Scenario: Reduced motion preference

- **WHEN** a user who prefers reduced motion activates a table of contents link
- **THEN** the page jumps to the section without animation

### Requirement: Accessibility limits of the current state are documented

The documentation SHALL state what assistive technologies are told about the current entry, as observed in each supported engine, and SHALL state any gap between the visual highlight and the exposed accessible state.

#### Scenario: Documentation page

- **WHEN** a user reads the component documentation
- **THEN** it describes whether the current entry is announced as current by assistive technologies in each supported engine
