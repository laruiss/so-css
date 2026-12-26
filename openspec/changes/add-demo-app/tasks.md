# Tasks

## 1. Demo app

- [x] 1.1 Create the `examples/demo` workspace app with its content and the four components, and verify in a browser that it renders in light and dark schemes and at phone width without horizontal scrolling
- [x] 1.2 Build the demo as prerendered HTML and CSS without any script, and verify with an integration test that the output contains no JavaScript
- [x] 1.3 Add integration tests with JavaScript disabled for the presence of the components, the table of contents targets, the dialogs and the theme controls, and verify they pass
- [x] 1.4 Verify in Firefox and WebKit that the page renders and that the note about the section highlight is shown
- [x] 1.5 Add the `demo:dev`, `demo:build` and `examples:dev` root scripts, document them in the README, and verify each one runs

## 2. Publication

- [x] 2.1 Add `netlify.toml` and verify its build command produces the published directory in a fresh clone
- [ ] 2.2 Connect the GitHub repository to a Netlify site and verify the public URL serves the demo
- [ ] 2.3 Link the published demo from the README and the documentation home page, and verify the links work

## Workflow follow-up

- Archive the change once the demo is published and reviewed.
