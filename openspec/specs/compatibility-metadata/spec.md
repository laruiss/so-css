# compatibility-metadata Specification

## Purpose

Makes each component's browser requirements explicit and machine-readable, so that documentation, demo warnings and multi-engine tests all derive from a single declaration.

## Requirements

### Requirement: Each component declares its platform requirements

Every component SHALL ship a machine-readable compatibility declaration in the core package, listing the platform features it relies on and, for each supported engine (Chromium, Gecko, WebKit), the minimum stable version, or the absence of support.

#### Scenario: Declaration is published with the core package

- **WHEN** a consumer installs the core package
- **THEN** they can read the compatibility declaration of any component, including its feature list and per-engine minimum versions

#### Scenario: A component unsupported in an engine

- **WHEN** a component relies on a feature that an engine has not shipped
- **THEN** its declaration marks that engine as unsupported rather than omitting it

### Requirement: Engine-limited enhancements are declared separately

A component MAY rely on a feature missing from some of its supported engines only for a purely cosmetic enhancement whose absence leaves every other documented behavior intact. Such a feature SHALL be declared as an enhancement, apart from required features, and SHALL NOT lower the component's declared engine support.

#### Scenario: Enhancement does not restrict support

- **WHEN** a component works in three engines and uses an enhancement shipped in one of them
- **THEN** its declaration still lists the three engines as supported, and lists the enhancement with its own engine versions

#### Scenario: Enhancement in the documentation

- **WHEN** a user reads the compatibility table of a component with an enhancement
- **THEN** the enhancement is listed with the engines that support it

#### Scenario: Enhancement does not trigger the demo warning

- **WHEN** a visitor opens the demo in a supported browser that lacks only an enhancement
- **THEN** no unsupported-browser warning is displayed

### Requirement: A feature is admissible once one stable engine ships it

A component SHALL only rely on platform features shipped in at least one stable engine release. Features available only behind flags, in preview channels or in origin trials SHALL NOT be used.

#### Scenario: Feature shipped in one engine only

- **WHEN** a feature is available in stable Safari but in no other engine
- **THEN** a component may use it, and its declaration lists WebKit as the only supported engine

#### Scenario: Feature behind a flag

- **WHEN** a feature is only available behind a browser flag
- **THEN** no component uses it

### Requirement: Documentation shows each component's compatibility

The documentation page of every component SHALL display a compatibility table generated from its declaration.

#### Scenario: Compatibility table matches the declaration

- **WHEN** a component's declaration changes
- **THEN** its documentation table reflects the change without manual editing

### Requirement: Demos warn on unsupported browsers without JavaScript

Each component demo SHALL display a visible warning when the current browser lacks a feature the component requires. The warning SHALL be driven by CSS feature queries only.

#### Scenario: Unsupported browser

- **WHEN** a visitor opens a component demo in a browser lacking a required feature
- **THEN** a warning naming the missing support is visible above the demo

#### Scenario: Supported browser

- **WHEN** a visitor opens the same demo in a browser that supports every required feature
- **THEN** no warning is displayed

#### Scenario: JavaScript disabled

- **WHEN** a visitor opens a demo with JavaScript disabled in a browser lacking a required feature
- **THEN** the warning is still displayed

### Requirement: Behavior tests run on every declared engine

Each component's behavior tests SHALL run on every engine its declaration lists as supported, and SHALL NOT run on engines it marks as unsupported.

#### Scenario: Multi-engine component

- **WHEN** a component declares support for Chromium, Gecko and WebKit
- **THEN** its behavior tests run on all three engines

#### Scenario: Single-engine component

- **WHEN** a component declares Chromium as its only supported engine
- **THEN** its behavior tests run on Chromium only, and the test run does not fail because of other engines
