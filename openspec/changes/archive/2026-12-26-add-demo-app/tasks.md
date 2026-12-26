# Tasks

## 1. Demo app

- [x] 1.1 Create the `examples/demo` workspace app with its content and the four components, and verify in a browser that it renders in light and dark schemes and at phone width without horizontal scrolling
- [x] 1.2 Build the demo as prerendered HTML and CSS without any script, and verify with an integration test that the output contains no JavaScript
- [x] 1.3 Add integration tests with JavaScript disabled for the presence of the components, the table of contents targets, the dialogs and the theme controls, and verify they pass
- [x] 1.4 Verify in Firefox and WebKit that the page renders and that the note about the section highlight is shown
- [x] 1.5 Add the `demo:dev`, `demo:build` and `examples:dev` root scripts, document them in the README, and verify each one runs

## 2. Publication

- [x] 2.1 Add `netlify.toml` and verify its build command produces the published directory in a fresh clone
- [x] 2.2 Connect the GitHub repository to a Netlify site and verify the public URL serves the demo
- [x] 2.3 Make the shared `netlify.toml` build the documentation or the demo depending on the site, and verify each public URL serves its own content
- [x] 2.4 Link the demo to the documentation and the repository, and link the documentation (home page and navigation) and the README to the demo, and verify the links work at the public URLs

## Workflow follow-up

- Archive the change once the demo is published and reviewed.
