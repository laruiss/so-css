# components/shape-wrap Specification

## Purpose

Provides editorial layouts where text flows around the actual outline of a visual (an image's opaque area or a geometric shape) instead of its rectangular box.

## Requirements

### Requirement: Shape wrap renders a floated visual followed by flowing content

The component SHALL render a root element with the class `so-shape-wrap` containing a visual floated to one side, then its default slot content. The root SHALL contain the float so the visual never overflows below the component.

#### Scenario: Rendering with an image

- **WHEN** the component is rendered with an image source, an alternative text and a paragraph
- **THEN** the output contains an `img` with that source and alternative text, floated, followed by the paragraph

#### Scenario: Float is contained

- **WHEN** the paragraph is shorter than the image
- **THEN** the component's height includes the full image, and following page content starts below it

#### Scenario: Custom visual

- **WHEN** a user provides their own visual content instead of an image source
- **THEN** that content is floated and used as the shape reference

### Requirement: The visual can sit on either side

The component SHALL accept a side option, `start` (default) or `end`, rendered as `data-side`, and SHALL follow the writing direction.

#### Scenario: End side in a left-to-right page

- **WHEN** the component is rendered with the `end` side in a left-to-right document
- **THEN** the visual is on the right and text flows on its left

#### Scenario: Right-to-left document

- **WHEN** the component is rendered with the default side in a right-to-left document
- **THEN** the visual is on the right

### Requirement: Text follows the image's opaque area

By default, text SHALL wrap around the area of the image whose opacity exceeds a threshold, rather than around its bounding box. The threshold and the gap between shape and text SHALL be configurable and exposed as `--so-shape-wrap-threshold` and `--so-shape-wrap-margin`.

#### Scenario: Image with transparent areas

- **WHEN** the component is rendered with a same-origin PNG of a circle on a transparent background
- **THEN** lines of text next to the transparent corners extend closer to the circle than its bounding box

#### Scenario: Custom margin

- **WHEN** the component is rendered with a margin of `1rem`
- **THEN** the root carries an inline `--so-shape-wrap-margin: 1rem` and text keeps that distance from the shape

### Requirement: A geometric shape can replace the image outline

The component SHALL accept a shape value (circle, ellipse, polygon or inset), exposed as `--so-shape-wrap-shape`, that defines the wrapping outline instead of the image's opaque area.

#### Scenario: Circle shape

- **WHEN** the component is rendered with the shape `circle(50%)`
- **THEN** text wraps around a circle inscribed in the visual's box, whatever the visual's transparency

### Requirement: Cross-origin limitation is documented

The documentation SHALL state prominently that an image-based outline only works for images that are same-origin or served with CORS headers, and that other images silently fall back to rectangular wrapping.

#### Scenario: Cross-origin image without CORS

- **WHEN** the component is rendered with an image from another origin that sends no CORS headers
- **THEN** text wraps around the image's rectangular box, as described in the documentation

#### Scenario: Documentation page

- **WHEN** a user reads the component documentation
- **THEN** the cross-origin limitation appears before the usage examples, together with the geometric shape alternative
