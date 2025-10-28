#### 23.3.0 (28 Oct 2025)
* Add: `min`, `max`, and `step` attributes to input.

#### 23.2.0 (28 Oct 2025)
* Add: `datetime-local` as a type for input.

#### 23.1.0 (15 Jul 2025)
* Add: `labelSlot` to provide an option to add in tooltips next to the label.

#### 23.0.2 (10 Jul 2025)
* Fix: missing prop `onKeyDown` is now correctly passed through.

#### 23.0.1 (27 Mar 2025)
* Fix: missing prop `onKeyPress` is now correctly passed through.

#### 23.0.0 (11 Mar 2025)
* Change: Remove types extending HTML Input props for compatibility.

#### 22.0.0 (6 Aug 2024)
* Change: `--cmds-interface-input-icon-color` to `--cmds-g-color-text-secondary`. This will result in a change of colour from `#8e9aad` to `#64748d`.
* Change: `--cmds-g-form-text-color` to `--cmds-g-form-field-text-color`.
* Change: `--cmds-g-form-background-color` to `--cmds-g-form-field-background-color`.
* Change: `--cmds-g-form-border-color` to `--cmds-g-form-field-border-color`.
* Change: `--cmds-g-form-hover-border-color` to `--cmds-g-form-field-hover-border-color`.
* Change: `--cmds-g-form-hover-shadow-color` to `--cmds-g-form-field-hover-shadow-color`.
* Change: `--cmds-g-form-focus-border-color` to `--cmds-g-form-field-focus-border-color`.
* Change: `--cmds-g-form-invalid-border-color` to `--cmds-g-form-field-invalid-border-color`.
* Change: `--cmds-g-form-invalid-hover-border-color` to `--cmds-g-form-field-invalid-hover-border-color`.
* Update: `css-internal` package.

#### 21.0.1 (7 Feb 2024)
* Fix: Move `role="search"` from input element to form element in SearchInput.

#### 21.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 20.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 20.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 19.1.0 (8 Dec 2023)
* Add: ability to set the counter position of the input with `counterPosition`.

#### 19.0.0 (12 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 18.3.0 (7 Sep 2023)
* Add: custom property `--cmds-interface-input-icon-position-horizontal-offset` for the iconOffset for `iconSlotLeft` and `iconSlotRight`.

#### 18.2.0 (25 Aug 2023)
* Add: state based qa hooks to `Input`

#### 18.1.0 (16 Aug 2023)
* Add: Theming capability for `SearchInput`.
* Add: Ability to customise icon colour with custom prop.
* Change: Use `simple` appearance for IconButton in clear button in `SearchInput`.

#### 18.0.0 (10 Aug 2023)
* Add: `connectRight` functionality to SearchInput.

#### 17.1.0 (5 Jul 2023)
* Change: Open component up to global theming with custom props.
* Change: Update `css-internal` and `FormHint` packages.
* Remove: Unnecessary Solar declarations.

#### 17.0.2 (31 May 2023)
* Fix: Increase hit area of clear button in `SearchInput`.

#### 17.0.1 (21 Apr 2023)
* Fix: Hide empty `div` below Input when there is nothing to display.

#### 17.0.0 (16 Dec 2022)
* Change: Externalise `@solar/file-input` dependency.

#### 16.0.0 (7 Dec 2022)
* Change: Update internals to use our @solar library.
* Change: Remove HTML Input props extension of type.

#### 15.0.1 (29 Sep 2022)
* Fix: Add hover state to SearchInput import.

#### 15.0.0 (29 Sep 2022)
* Update: Focus state with existing CMDS focus ring style for consistency.
* Add: Hover state to introduce consistency.
* Remove: `version` property.

#### 14.2.6 (15 Aug 2022)
* Fix: Use correct casing for `autoComplete` prop (was `autocomplete`).
* Fix: Add required appearance property to IconButton in SearchInput.

#### 14.2.0 (15 Nov 2021)
* Add: New `SearchInput` export, to create a search bar with the ability to clear the input.

#### 14.1.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 14.0.0 (21 Feb 2021)
* Change: update `forwardRef` types.

#### 13.1.0 (28 Jan 2021)
* Add: ability to use html input `time` as a type that will allow the native time picker available to browsers.

#### 13.0.0 (3 Aug 2020)
* Remove: `icon` and `iconPosition` props. These are now deprecated. Use `iconSlotLeft` and `iconSlotRight` instead.
* Remove: `isFocused` prop. Use `autoFocus` instead.

#### 12.0.1 (10 Jul 2020)
* Fix: Properly bind the `value` prop to the Input.

#### 12.0.0 (10 Jul 2020)
* Change: Implement forwardRef properly, this is a breaking change, because it could have unintended consequences.

#### 11.2.0 (8 Jul 2020)
* Add: Css Custom properties.

#### 11.1.3 (2 Jul 2020)
- Fix: Issue where connectRight spacing was lost.

#### 11.1.2 (26 Jun 2020)
- Remove: dependency on @cmds/form-hint

#### 11.1.1 (26 Jun 2020)
- Fix: Condition for console warning for to-be-deprecated props.

#### 11.1.0 (24 Jun 2020)
- Add: `iconSlotLeft` and `iconSlotRight`. This will allow an icon to be added to either side of an Input. `icon` and `iconPosition` are flagged for deprecation in the next major version.

#### 11.0.3 (28 May 2020)
- Fix: A discovered breaking change from `9.3.0` is addressed here where uncontrolled inputs became impossible because of `value` always being set. This affected `ForwardToFriend` which is our only app which uses uncontrolled. This rectifies this issue.

#### 11.0.0 (20 May 2020)
- Remove: `showRequiredStar` and `errorBlock` props as these are now deprecated.

#### 10.1.0 (18 May 2020)
-   Add: `descriptionAction` to supply an action alongside the description, to the right of the Input.

#### 10.0.0 (12 May 2020)
-   Change: Update FormHint dependency.

#### 9.3.0 (28 Apr 2020)

-   Add: Add character counter.

#### 9.2.2 (26 Mar 2020)

-   Fix: Inheritance issue with connectRight leaking margins to Select/Button/Inputs that were children of the connectRight element

#### 9.2.0 (10 Mar 2020)

-   Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

-   Add: [#1052](https://git.campmon.com/CMDS/cmds/issues/1052) Provide ref prop accessible. ([@ryany](https://git.campmon.com/ryany))

#### 9.1.2 (14 Dec 2019)

-   Fix: Add `disabled` prop to component for disabled state.

#### 9.1.1 (4 Dec 2019)

-   Fix: Align `box-shadow` style with other form elements.
-   Fix: Code cleanup.

#### 9.1.0 (13 Nov 2019)

-   Change: allow errorMessage to have a ReactNode

#### 9.0.1 (12 Nov 2019)

-   Fix: Remove whitespace around icon.

#### 9.0.0 (11 Nov 2019)

-   Change: Increase height to 46px.

#### 8.0.1 (5 Nov 2019)

-   Fix: Adjust horizontal padding for component.

#### 8.0.0 (29 Oct 2019)

-   Change: remove className prop

#### 7.1.0 (25 Oct 2019)

-   Add: `iconPosition` prop to set position of `icon`.

#### 7.0.4 (8 Oct 2019)

-   Fix: Clean up CSS classes.

#### 7.0.2 (17 Sep 2019)

-   Fix: Adjust line height for icon.

#### 7.0.1 (16 Sep 2019)

-   Fix: Allow an icon button to be used in `icon`.

#### 7.0.0 (23 Aug 2019)

-   Fix: Incorrect line height.
-   Fix: Remove border from Select added with `connectRight`.

#### 6.0.0 (23 Aug 2019)

-   Update: Add space between component and a Button or Select added with `connectRight`.

#### 5.0.0 (17 Jul 2019)

-   Update: Remove old CSS references.

#### 4.2.1 (16 Jul 2019)

-   Fix: Update CSS to use global variables.

#### 4.2.0 (16 Jul 2019)

-   Add: `icon` prop to add an icon to the Input.

#### 4.1.1 (14 Jun 2019)

-   Fix: `border-radius` bug.

#### 4.1.0 (14 Jun 2019)

-   Add: `connectRight` prop to add a component or element to the right of the Input.

#### 4.0.6 (11 Jun 2019)

-   Fix: Error state and focused error state.

#### 4.0.5 (5 Jun 2019)

-   Add: External dependency for `form-hint`.

#### 4.0.4 (14 Mar 2019)

-   Fix: Remove CSS reference that is now covered in `css-global`.

#### 4.0.0 (18 Jan 2019)

-   Change: Rewrite component in Typescript with Type definitions.

#### 3.1.0 (12 Dec 2018)

-   Update: `id` property to be required.

#### 3.0.0

-   Extract CMDS dependencies as peer dependencies

#### 2.2.0

-   Add qa hook by default to input

#### 2.1.4 (10 May 2018)

-   Update focus for error state to make appearance clearer and more obvious.

#### 2.1.2

-   Update suffixes for ARIA attributes to use `-hint`.
-   Update component to use HTML5 `autofocus` attribute.

#### 1.1.1

-   Initial release
