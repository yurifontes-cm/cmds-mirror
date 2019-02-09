# CMDS roadmap
Feb 9, 2019

## Upcoming

### General
- Detaching the brand, making it easier to move the visual style forward in the future, and potentially re-use in other brands.
- Preparations for the next iteration of CMDS.
- Phase out the use of Sass, in favour of PostCSS.

### Docs
- Section off to Developers/Designers/Content
- Getting started guide for CMDS
- Font sizes code copy wrap with rem
- Moving insights related CMDS components to Data visualization section
- Investigate toggles for how we display different examples
- Remove list, menu, search from cmds components
- Spinner: Example of full page implementation
- Checkbox showing examples of a group of checkboxes
- Status page of components
- Status of components (we will add a property to package.json and communicate to both the page in docs, and a status page)
- A section for communicating exactly what is provided by css-global
- Icons: Investigation of a better way to display icons in documentation
- Investigation and documentation of components ability to accept refs/forwardRef
- Github link in all components
- Draggable component container (to demonstrate how the component behaves at different sizes)
- Investigate making it easier to see how the component looks in different browsers

### New components 
- Layout helpers (pending discussion with design)
- Colorpicker (pending discussion with design)
- Intrinsic sizing utility (for flexible media use cases)

### Additions to existing components
- Checkbox: Indeterminate checkbox.
- Checkbox: CheckboxGroup a sub component of checkbox. (A helper for implementing as a group)
- Radio: Making radio group a sub component of Radio (A helper for implementing as a group)
- CSS-Internal: Make aliases for colour variables without the 100x scale. 1-10.
- Proper ES module exports which will garauntee much smaller bundle sizes where used.

### Changes to components
- Input: Investigate Slots pattern for input (select, button, etc) so that we don’t need separate components.
- EditInline/Search/Typeahead/Input: Investigation into consolidating these components.
- Radio/RadioPanel: Consolidation of the two components.
- Skeleton loader: Configuration over composition.
- Datepicker: revisiting the technical implementation of this component as it is far too large
- Modal: reintroduction of focus-trapping for better accessibility

### Component creation
- Improve the experience of scaffolding out a component.

### Component publishing
- Add tests to all release scripts
