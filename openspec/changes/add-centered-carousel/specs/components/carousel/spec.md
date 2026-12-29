# Spec Delta

## ADDED Requirements

### Requirement: Slides can stop in the middle

Users SHALL be able to choose that slides stop in the middle of the carousel. Every slide SHALL then reach the middle, including the first and the last, in every engine, in left-to-right and right-to-left pages. Without this choice, slides SHALL stop at the start.

#### Scenario: Page load

- **WHEN** a centered carousel is displayed
- **THEN** its first slide is in the middle

#### Scenario: Last slide

- **WHEN** a user slides to the end of a centered carousel
- **THEN** the last slide is in the middle

#### Scenario: One slide at a time

- **WHEN** a user activates the next button of a centered carousel, or presses the arrow key towards the next slide
- **THEN** the following slide is in the middle

#### Scenario: Slides wider than the carousel

- **WHEN** the width of slides is set to more than the width of a centered carousel
- **THEN** each slide is limited to the carousel and stops in the middle

## MODIFIED Requirements

### Requirement: Navigation dots

In engines that support generated markers, the carousel SHALL have one dot per slide, named by the label of the slide. The dots of the slides in view SHALL be distinguishable without relying on color alone, from the moment the page loads. In a centered carousel, only the dot of the slide in the middle SHALL be. In right-to-left pages, an engine that cannot tell which slides are in view MAY distinguish a single dot, which SHALL be the dot of a slide in view.

#### Scenario: Going to a slide

- **WHEN** a user activates the third dot
- **THEN** the third slide comes into view and its dot is filled

#### Scenario: Several slides in view

- **WHEN** three slides out of eight are in view in a left-to-right page and a user slides to the end with the next button
- **THEN** three dots are filled at each step, and none is skipped

#### Scenario: Centered carousel

- **WHEN** a user slides from the first slide of a centered carousel to the last, with several slides in view
- **THEN** one dot is filled at each step, for the slide in the middle, and none is skipped

#### Scenario: Right-to-left page

- **WHEN** a carousel is displayed in a right-to-left page
- **THEN** the dot of the first slide is filled, and no dot is filled for a slide out of view

#### Scenario: Forced colors

- **WHEN** a user has forced colors enabled
- **THEN** the dots of the slides in view are still distinguishable

### Requirement: Useless controls are hidden

The buttons and dots SHALL NOT be displayed or reachable when the carousel has nothing to scroll: when all slides fit, or when a centered carousel has a single slide.

#### Scenario: Wide screen

- **WHEN** all slides fit in a carousel that is not centered
- **THEN** there are no buttons, no dots and no empty space for them

#### Scenario: Single centered slide

- **WHEN** a centered carousel has one slide
- **THEN** there are no buttons, no dots and no empty space for them
