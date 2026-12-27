# Tasks

## 1. Build mechanism

- [x] 1.1 Render a demo file to formatted HTML without framework comments, verified by a unit test on the Accordion demo that also checks inline spacing
- [x] 1.2 Expand the demos of a Markdown page, with the stylesheet on request, verified by unit tests covering a missing demo, a missing stylesheet and an existing setup script
- [x] 1.3 Update the page when a demo changes in development, verified by editing a demo with the server running

## 2. Accordion pilot

- [x] 2.1 Convert the two demos of the Accordion page, add its stylesheet and remove "Plain HTML", verified by the documentation build and a check of the page in a browser, with and without JavaScript
- [x] 2.2 Get the maintainer's approval of the Accordion page before converting the others, verified by their answer

## 3. Other pages

- [x] 3.1 Convert Dialog, ReadableText, ShapeWrap, Textarea, Toc and Tooltip, keeping the advice of their "Plain HTML" sections, verified by the documentation build and a check of each page
- [x] 3.2 Require a demo with its HTML and the stylesheet on every component page, verified by a test that derives the list of components from the core stylesheets
- [x] 3.3 Update the usage guide, which points to the markup of each component page, verified by the existing usage documentation tests

## 4. Integration

- [x] 4.1 Run lint, type checking, every test project and both Netlify builds, all passing
