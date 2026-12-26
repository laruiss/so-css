# components/tooltip Specification

## Purpose

Provides a short supplementary hint attached to a button or a link, shown on hover and keyboard focus and dismissed by the browser itself, with no script.

## Requirements

### Requirement: Tooltip renders a native hint popover with a required id

The component SHALL render an element with the class `so-tooltip`, the native hint popover behavior and the id given by a required prop, so that a control can target it.

#### Scenario: Rendering

- **WHEN** the component is rendered with the id `save-tip` and the text "Saves a draft"
- **THEN** the output is a hidden hint popover with class `so-tooltip`, id `save-tip` and that text

### Requirement: Tooltip follows the interest shown in its control

A button or link declaring the tooltip as its interest target SHALL show it when hovered or focused with the keyboard, and hide it when that interest ends.

#### Scenario: Hover

- **WHEN** a user moves the pointer over the control
- **THEN** the tooltip is shown, and it is hidden after the pointer leaves both the control and the tooltip

#### Scenario: Keyboard focus

- **WHEN** a user moves focus to the control with the keyboard
- **THEN** the tooltip is shown, and focus stays on the control

### Requirement: Tooltip can be dismissed and hovered

The tooltip SHALL be dismissible with Escape without moving focus, and SHALL stay visible while the pointer is over it.

#### Scenario: Escape

- **WHEN** the tooltip is visible and the user presses Escape
- **THEN** the tooltip is hidden and focus stays on the control

#### Scenario: Pointer over the tooltip

- **WHEN** the user moves the pointer from the control onto the tooltip
- **THEN** the tooltip stays visible

### Requirement: Tooltip is placed next to its control

The tooltip SHALL be displayed above its control by default, on another side when requested, and on the opposite side when the requested one lacks space.

#### Scenario: Default placement

- **WHEN** a tooltip is shown and there is enough space above its control
- **THEN** it is displayed above the control and centered on it

#### Scenario: Not enough space

- **WHEN** a tooltip is shown for a control at the top edge of the viewport
- **THEN** it is displayed below the control

#### Scenario: Requested side

- **WHEN** the component is rendered with another placement
- **THEN** its root element carries that placement as a `data-placement` attribute, and the tooltip is displayed on that side

### Requirement: Tooltip text is available to assistive technologies

The markup contract SHALL associate the tooltip with its control as a description, so that its text is exposed even where the tooltip is never displayed.

#### Scenario: Description of the control

- **WHEN** an assistive technology reads the control while the tooltip is hidden
- **THEN** the description of the control is the text of the tooltip

### Requirement: Tooltip has no fallback

In engines that do not support interest targets, the tooltip SHALL stay hidden and its control SHALL keep working. The documentation SHALL state that a tooltip never carries essential information.

#### Scenario: Unsupported engine

- **WHEN** a user hovers the control in an engine without interest targets
- **THEN** no tooltip is displayed, and activating the control still performs its action

### Requirement: Tooltip appearance is themable

The component SHALL expose documented `--so-tooltip-*` tokens for its colors, radius, padding, maximum width and distance to the control. Its transition SHALL be disabled when the user prefers reduced motion.

#### Scenario: Overriding a token

- **WHEN** a user sets the background token of the tooltip
- **THEN** only tooltips change, and other components keep their colors
