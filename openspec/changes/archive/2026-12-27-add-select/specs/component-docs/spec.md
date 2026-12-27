# Spec Delta

## MODIFIED Requirements

### Requirement: Component pages show their source stylesheet

The page of every component SHALL show the source stylesheet of the component next to the code and the HTML of each of its main demos, with a link to the file in the repository and a link to the documentation of the tokens it relies on.

#### Scenario: Reading the stylesheet

- **WHEN** a reader selects the CSS of any demo of the page
- **THEN** they see the content of its source file, comments included
