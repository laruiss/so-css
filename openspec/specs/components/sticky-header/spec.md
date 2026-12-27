# components/sticky-header Specification

## Purpose

Provides a page header that stays at the top while content scrolls under it, with optional visual effects tied to scrolling that need no script.

## Requirements

### Requirement: Sticky header renders a landmark that stays at the top

The component SHALL render a root element with the class `so-sticky-header`, a `header` by default, that stays at the top of its scrolling area once scrolled to. Its content is free, and users MAY choose another root element.

#### Scenario: Scrolling

- **WHEN** a user scrolls past the initial position of the header
- **THEN** the header stays at the top of the viewport, above the content

#### Scenario: Page header

- **WHEN** the component is rendered at the top level of a page
- **THEN** it is exposed as the banner landmark

#### Scenario: Other element

- **WHEN** the component is rendered with another root element, such as `div`
- **THEN** it behaves the same

### Requirement: Header is separated from the content in every engine

The header SHALL have an opaque background and a visible bottom border in every state.

#### Scenario: Engine without scroll state queries

- **WHEN** content scrolls under the header in an engine that cannot detect that it is stuck
- **THEN** the content is not visible through the header, and the border separates them

### Requirement: Header looks raised once it is stuck

In engines that can detect it, the header SHALL look raised while it is stuck, and only then, in both light and dark color schemes. This look is an enhancement: every other behavior SHALL be the same without it.

#### Scenario: Header in the middle of a page

- **WHEN** a user scrolls until the header reaches the top, then back
- **THEN** a shadow appears when the header sticks, and disappears when it is released

#### Scenario: Dark page

- **WHEN** the header sticks on a page using the dark color scheme
- **THEN** its background becomes visibly lighter than the page, and its shadow is visible on the page

#### Scenario: No warning

- **WHEN** a visitor opens the documentation in an engine without this effect
- **THEN** no unsupported-browser warning is displayed

### Requirement: Header is lighter while scrolling up

In engines that can detect the scrolling direction, the background of the stuck header SHALL be slightly lighter after the page scrolls up than after it scrolls down, in both light and dark color schemes. Both SHALL be visibly different from the background of the header when it is not stuck. A background set by the user SHALL be kept.

#### Scenario: Going back up

- **WHEN** a user scrolls down a page, then up without reaching the top
- **THEN** the background of the header becomes slightly lighter, and goes back to the previous one when scrolling down again

### Requirement: Hidden header does not block the content

The area left by a hidden header SHALL NOT intercept the pointer.

#### Scenario: Clicking where the header was

- **WHEN** the header is hidden and a user clicks a link at the top of the view
- **THEN** the link is followed

### Requirement: Targets of in-page links stay visible

Pages using the component SHALL stop scrolling to a target below the header, from a documented height token that also sets the minimum height of the header.

#### Scenario: Following a link

- **WHEN** a user follows a link to a section of the page
- **THEN** the top of the section is just below the header

#### Scenario: Changing the height

- **WHEN** a user sets the height token on the root element of the page
- **THEN** both the header and the position of targets follow it

### Requirement: Header can hide while scrolling down

The component SHALL accept an option, off by default, to move the header out of view while it is stuck and the page scrolls down, and to show it again as soon as the page scrolls up. The content SHALL NOT move. In engines without this feature, the header SHALL stay visible.

#### Scenario: Reading down, then up

- **WHEN** the option is set and a user scrolls down, then up
- **THEN** the header leaves the view, then comes back

#### Scenario: Before sticking

- **WHEN** the option is set and a user scrolls down without reaching the point where the header sticks
- **THEN** the header stays visible at its place

#### Scenario: Declared scrolling area

- **WHEN** a page declares an inner scrolling area as documented, and a user scrolls it down
- **THEN** the header inside it hides and comes back as on a page

#### Scenario: Option not set

- **WHEN** a user scrolls down a page whose header does not have the option
- **THEN** the header stays visible

### Requirement: Focused header is never hidden

The header SHALL be visible while focus is inside it.

#### Scenario: Keyboard navigation

- **WHEN** the header is hidden and keyboard focus moves to one of its links
- **THEN** the header is shown, and stays visible until focus leaves it

### Requirement: Effects respect reduced motion

The raised look and the movement of the header SHALL be animated only for users who do not prefer reduced motion.

#### Scenario: Reduced motion

- **WHEN** a user who prefers reduced motion scrolls
- **THEN** the look and the position of the header change without transition

### Requirement: Effects on the page are documented

The documentation SHALL state what the component sets on the root element of the page, that hiding follows the scrolling of the page unless an inner scrolling area is declared, and when to change the height token.

#### Scenario: Reading the limits

- **WHEN** a user reads the page of the component
- **THEN** it describes these three points

### Requirement: Sticky header appearance is themable

The component SHALL expose documented `--so-sticky-header-*` tokens for its height, background, background once stuck, background while scrolling up, color, border color, shadow and padding.

#### Scenario: Overriding a token

- **WHEN** a user sets the background token of the header
- **THEN** only sticky headers change, and other components keep their colors
