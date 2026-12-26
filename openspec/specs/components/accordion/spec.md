# components/accordion Specification

## Purpose

Provides a panel whose content is shown or hidden by its header, alone or in a group where only one panel stays open, with all interaction handled by the native disclosure element.

## Requirements

### Requirement: Accordion renders one native disclosure panel

The component SHALL render a single native `details` element with the class `so-accordion`, whose `summary` contains the title and whose body contains the content.

#### Scenario: Rendering

- **WHEN** the component is rendered with the title "Is there a script?" and some content
- **THEN** the output is a closed `details` element with class `so-accordion`, whose summary shows the title

#### Scenario: Toggling

- **WHEN** a user activates the header with a pointer, Enter or Space
- **THEN** the content is shown if it was hidden, and hidden if it was shown

### Requirement: Accordion title accepts custom content

The component SHALL accept custom title content, including a heading element, in place of the title text.

#### Scenario: Heading in the title

- **WHEN** the title is provided as a level 3 heading
- **THEN** the heading is rendered inside the summary, and activating it toggles the panel

### Requirement: Panels are independent unless they share a name

Several panels SHALL be able to stay open at the same time, unless they are given the same group name, in which case opening one SHALL close the others.

#### Scenario: Independent panels

- **WHEN** a user opens a second panel and neither panel has a group name
- **THEN** both panels are open

#### Scenario: Exclusive group

- **WHEN** a user opens a panel while another panel with the same group name is open
- **THEN** the other panel closes

### Requirement: Accordion can start open

The component SHALL accept an option that sets the initial state of the panel to open. Afterwards, the state SHALL belong to the browser.

#### Scenario: Initially open

- **WHEN** the component is rendered with the open option
- **THEN** its content is visible, and the user can close it

#### Scenario: Unrelated update

- **WHEN** the user has closed an initially open panel and the surrounding page renders again with the same options
- **THEN** the panel stays closed

### Requirement: Adjacent panels form a visual block

Panels placed next to each other SHALL be displayed as a single block with shared separators, without a wrapper element.

#### Scenario: Consecutive panels

- **WHEN** three accordions follow each other in the same parent
- **THEN** a single separator is displayed between two panels, and only the outer corners are rounded

### Requirement: Height animation is an enhancement

Opening and closing SHALL be animated in engines able to animate to an automatic height, and immediate elsewhere. The animation SHALL be disabled when the user prefers reduced motion.

#### Scenario: Engine without support

- **WHEN** a panel is opened in an engine that cannot animate to an automatic height
- **THEN** the content appears immediately and everything else works the same

#### Scenario: Reduced motion

- **WHEN** the user prefers reduced motion
- **THEN** panels open and close without animation

### Requirement: Accordion appearance is themable

The component SHALL expose documented `--so-accordion-*` tokens for its colors, border, radius and padding, each defaulting to a global token.

#### Scenario: Overriding a token

- **WHEN** a user sets the background token of the accordion
- **THEN** only accordions change, and other components keep their colors
