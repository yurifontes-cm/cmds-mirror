
#### 19.1.0 (15 Jul 2025)
* Add: `labelSlot` to provide an option to add in tooltips next to the label.

#### 19.0.0 (6 Aug 2024)
* Change: `--cmds-g-form-text-color` to `--cmds-g-form-field-text-color`.
* Change: `--cmds-g-form-background-color` to `--cmds-g-form-field-background-color`.
* Change: `--cmds-g-form-border-color` to `--cmds-g-form-field-border-color`.
* Change: `--cmds-g-form-hover-border-color` to `--cmds-g-form-field-hover-border-color`.
* Change: `--cmds-g-form-hover-shadow-color` to `--cmds-g-form-field-hover-shadow-color`.
* Change: `--cmds-g-form-focus-border-color` to `--cmds-g-form-field-focus-border-color`.
* Change: `--cmds-g-form-invalid-border-color` to `--cmds-g-form-field-invalid-border-color`.
* Change: `--cmds-g-form-invalid-hover-border-color` to `--cmds-g-form-field-invalid-hover-border-color`.
* Update: `css-internal` package.

#### 18.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 17.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 17.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 16.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 15.2.0 (25 Aug 2023)
* Add: qa hooks for disabled, and invalid.

#### 15.1.0 (5 Jul 2023)
* Change: Open component up to global theming with custom props.
* Change: Update `css-internal` and `FormHint` packages.
* Remove: Unnecessary Solar declarations.

#### 15.0.5 (21 Jun 2023)
* Fix: Type missing around HTML Select props.

#### 15.0.3 (16 Jun 2023)
* Change: PureComponent to Function Component

#### 15.0.2 (16 Jun 2023)
* Fix: Select when text is zoomed will now scale appropriately.

#### 15.0.1 (28 Dec 2022)
* Change: Fix select border colour to be `#d2d7df`.

#### 15.0.0 (16 Dec 2022)
* Change: Externalise `@solar/react-select` dependency.

#### 14.0.0 (7 Dec 2022)
* Change: Replace the internals of the Select with `@solar/react-select`.

#### 13.0.0 (29 Sep 2022)
* Update: Focus state with existing CMDS focus ring style for consistency.
* Add: Hover state to introduce consistency.
* Remove: `version` property.

#### 12.2.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 12.1.3 (1 Apr 2021)
* Fix: missing required attribute on Select box.

#### 12.1.2 (18 Sep 2020)
* Fix: selector not matching svg.

#### 12.1.1 (9 Sep 2020)
* Fix: vertical alignment of caret.

#### 12.1.0 (8 Jul 2020)
* Add: Css Custom properties.

#### 12.0.1 (26 Jun 2020)
* Fix: remove form-hint and theme switcher from dependencies

#### 12.0.0 (20 May 2020)
* Remove: deprecate `showRequiredStar` and `errorBlock`

#### 11.0.0 (13 May 2020)
* Change: Update FormHint dependency.

#### 10.1.0 (23 Mar 2020)
* Add: CSS theme for `envelope-bridge` supplied by the `<ThemeSwitcher>` component.
* Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 10.0.1 (3 Dec 2019)
* Fix: Adjust `box-shadow` and height of component.

#### 10.0.0 (18 Nov 2019)
* Change: Remove `className` prop.

#### 9.0.1 (14 Nov 2019)
* Fix: select box arrow was not clickable

#### 9.0.0 (12 Nov 2019)
* Change: Increase height to 46px.
* Change: Remove support for old pre-`connectRight` functionality.

#### 8.1.0 (8 Oct 2019)
* Change: Update background color to be white and remove box shadow.

#### 8.0.1 (23 Aug 2019)
* Fix: Inherit `border-radius` value when component is in a focused state.

#### 8.0.0 (22 Aug 2019)
* Fix: Explicitly add `line-height` to the component.

#### 7.0.0 (22 Aug 2019)
* Add: `connectRight` prop to add a component or element to the right of the component.

#### 6.1.2 (11 Jun 2019)
* Fix: Error state and focused error state.

#### 6.1.1 (5 Jun 2019)
* Add: External dependency for `form-hint`.

#### 6.0.4 (14 Mar 2019)
* Fix: Remove CSS reference that is now covered in `css-global`.

#### 6.0.0 (18 Jan 2019)
* Change: Rewrite component in Typescript with Type definitions.

#### 5.1.1 (17 Dec 2018)
* Fix: Remove `flex-grow` from component wrapper.

#### 5.1.0 (11 Dec 2018)
* Update: `id` property to be required.
* Add: Styling to position component next to a Button component.

#### 5.0.0
* Change: remove CMDS dependencies and make peer dependency to prevent CSS overlap

#### 4.1.0
* Add: qa-hook by default to the select box `qa-select-${id}`

#### 4.0.0
* Move: className extension to the top level of the component, this is in order for the className to have access to the entire component structure

#### 3.2.0
* Add required star - this allows an option to show an asterisk when a field is required

#### 3.1.0
* Add aria-invalid

#### 3.0.0
* Remove defaultValue from select

#### 2.0.0
* Change the way the className works to make it more extensible rather than override the entire class name

#### 1.0.0
* Initial release

