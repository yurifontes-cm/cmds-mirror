# CMDS roadmap
Feb 9, 2019

## Upcoming

### General
- Detaching the brand, making it easier to move the visual style forward in the future, and potentially re-use in other brands.
- Preparations for the next iteration of CMDS.
- Phase out the use of Sass, in favour of PostCSS. Apart from the usual problems sass installation brings, Sass is deprecating one of the main features we use it for, PostCSS provides what we need, and allows us to actually write tests to the functionality it brings.

### Docs
- Section off to Developers/Designers/Content - From reviewing other design systems its clear that our documentation should cater better to the users of the documentation
- Getting started guide for CMDS - A technical guide to getting up and running to make it easier for new starters
- Font sizes code copy wrap with rem - We found an issue with people copying and pasting the variables and wondering why they didn't work. We didn't make this obvious enough.
- Moving insights related CMDS components to Data visualization section. At the moment we have one section of the app where data visualization makes sense - in this iteration of CMDS we'll move these components to a data visualization section to get them out of the way of the common/core components.
- Investigate toggles for how we display different examples. As we've seen in other design systems, this might make it much easier for people to see what is available.
- Remove list, menu, search from cmds components in the navigation - These components aren't really being used, and get in the way of the common/core components.
- Spinner: Example of full page implementation - we find this to be a pretty common need with people using the library.
- Checkbox showing examples of a group implementation - we provided this for radio panel, but didn't for checkboxes
- Status page of components - this will help us communicate better the health/stability of components.
- Status of components (we will add a property to package.json and communicate to both the page in docs, and a status page)
- A section for communicating exactly what is provided by css-global - we find that sometimes it requires you to dig through code to get the exact class you need. This needs to be better communicated to developers.
- Icons: Investigation of a better way to display icons in documentation - as seen in other systems, we could display these much better.
- Investigation and documentation of components ability to accept refs/forwardRef - this is to allow the use of refs from react/preact with any of our components
- Github link in all components - sometimes you just need to look at the component code, we'll be aiming to make this easier.
- Draggable component container - Making it easier to demonstrate how the component behaves at different container sizes.
- Investigate making it easier to see how the component looks in different browsers - we often need to check if a problem exists because of the application using the component, or if the component itself has a problem with a browser. We will be looking into ways to make this easier.
- Major version upgrade guides. 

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
