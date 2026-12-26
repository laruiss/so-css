# components/readable-text Specification

## Purpose

Provides text that stays readable over any background, using color blending when the background is unknown (images, scrolling content) and automatic contrast color when the background is a known color.

## Requirements

### Requirement: Readable text renders a single element with a mode

The component SHALL render one element with the class `so-readable-text` containing its default slot, and a `data-mode` attribute whose value is `blend` (default) or `contrast`. The rendered element SHALL be a `span` by default and configurable to another element.

#### Scenario: Default rendering

- **WHEN** the component is rendered with the text "Hello" and no props
- **THEN** the output is a `span` with class `so-readable-text`, `data-mode="blend"` and the text "Hello"

#### Scenario: Custom element

- **WHEN** the component is rendered as a heading element
- **THEN** the output element is that heading, with the same class and attributes

### Requirement: Blend mode adapts to whatever lies behind the text

In `blend` mode, the text SHALL be painted with a difference blend against the content rendered behind it, so that it appears light over dark areas and dark over light areas, including over images and content that scrolls beneath it.

#### Scenario: Text over a dark area

- **WHEN** blend-mode text is placed over a black background
- **THEN** the text renders white

#### Scenario: Text over a light area

- **WHEN** blend-mode text is placed over a white background
- **THEN** the text renders black

#### Scenario: Text spanning contrasting areas

- **WHEN** blend-mode text spans the boundary between a black area and a white area
- **THEN** the part over black renders light and the part over white renders dark

### Requirement: Blend effect stays within an isolated ancestor

The blend SHALL only involve content painted behind the text inside its nearest ancestor that creates an isolated group, so that users can bound the effect.

#### Scenario: Isolated container

- **WHEN** blend-mode text sits in a container with `isolation: isolate` placed over a colored page background
- **THEN** the text blends with the container's own content only, not with the page background behind the container

### Requirement: Contrast mode picks a contrasting color for a known background

In `contrast` mode, the component SHALL accept a background color, apply it as the element's background through the `--so-readable-text-bg` custom property, and render the text in a color computed by the browser to contrast with it.

#### Scenario: Dark known background

- **WHEN** the component is rendered in contrast mode with a dark navy background color
- **THEN** the element has that background, and its text renders in a light color

#### Scenario: Light known background

- **WHEN** the component is rendered in contrast mode with a pale yellow background color
- **THEN** its text renders in a dark color

#### Scenario: Background color passed as a custom property

- **WHEN** the component is rendered in contrast mode with a background color prop
- **THEN** the root element carries an inline `--so-readable-text-bg` set to that color

### Requirement: Limitations of blend mode are documented

The documentation SHALL state that blend mode yields low contrast over mid-luminance backgrounds and that the text color is dictated by the background, and SHALL recommend contrast mode when the background color is known.

#### Scenario: Documentation page

- **WHEN** a user reads the component documentation
- **THEN** it shows a mid-grey example demonstrating the low-contrast case and points to contrast mode
