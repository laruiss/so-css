# Spec Delta

## ADDED Requirements

### Requirement: Phases stop in the middle

The carousel of the phases of the Moon SHALL show the current phase in the middle, with its drawing and its text centered.

#### Scenario: Page load

- **WHEN** a visitor reaches the phases of the Moon
- **THEN** the new moon is in the middle of the carousel, and the edge of a following phase is visible

#### Scenario: Next phase

- **WHEN** a visitor moves to the next phase
- **THEN** it stops in the middle, between the previous one and the following one
