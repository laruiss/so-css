# component-docs Specification

## Purpose

Defines what the documentation page of a component shows about its demos, its markup and its styles, so that readers can use the component with or without Vue.

## Requirements

### Requirement: Main demos show the HTML they produce

The page of every component SHALL show, with each of its main demos, the Vue code of the demo and the HTML it produces.

#### Scenario: Reading the HTML of a demo

- **WHEN** a reader selects the HTML of a demo
- **THEN** they see the indented markup produced by that demo, without framework comments

#### Scenario: Several components

- **WHEN** a demo is made of several elements, such as a control and the component it opens
- **THEN** the HTML shows all of them

### Requirement: Demo, code and HTML share one source

The live demo, the Vue code and the HTML shown together SHALL come from the same source, with no copy to maintain.

#### Scenario: Markup change

- **WHEN** the markup rendered by a component changes and the documentation is built
- **THEN** the HTML shown reflects the change without manual editing

#### Scenario: Missing demo

- **WHEN** a page refers to a demo that does not exist
- **THEN** the build of the documentation fails and names the missing file

### Requirement: Component pages show their source stylesheet

The page of every component SHALL show the source stylesheet of the component next to the code and the HTML of each of its main demos, with a link to the file in the repository and a link to the documentation of the tokens it relies on.

#### Scenario: Reading the stylesheet

- **WHEN** a reader selects the CSS of any demo of the page
- **THEN** they see the content of its source file, comments included

### Requirement: Code can be read without JavaScript

The Vue code, the HTML and the stylesheet of a demo SHALL all be readable with JavaScript disabled.

#### Scenario: Changing tab

- **WHEN** a reader with JavaScript disabled selects the Vue code, the HTML or the CSS of a demo
- **THEN** the selected code is displayed, and the others are hidden
