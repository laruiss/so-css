# Spec Delta

## ADDED Requirements

### Requirement: The slide in the middle can stand out

Users SHALL be able to set, with a documented token, the scale of the slides that are not in the middle of a centered carousel. At rest, the slide in the middle SHALL be the only one at full size. By default, all slides SHALL have the same size. The contrast of slides SHALL NOT change.

#### Scenario: At rest

- **WHEN** the token is set to 0.75 and a centered carousel is at rest
- **THEN** the slide in the middle is at full size, and all others are at 75% of it

#### Scenario: Moving to the next slide

- **WHEN** a user slides towards the next slide
- **THEN** the current one shrinks as it leaves the middle, and the next one is at full size once there

#### Scenario: Right-to-left page

- **WHEN** such a carousel is in a right-to-left page
- **THEN** no slide other than the one in the middle stands out

#### Scenario: Engine without scroll-driven animations

- **WHEN** the browser does not support them
- **THEN** all slides are at full size

#### Scenario: Carousel that is not centered

- **WHEN** the token is set on a carousel that is not centered
- **THEN** all slides are at full size
