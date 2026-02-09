#### 20.4.0 (9 Feb 2026)
* Add: `labelSlot` to `<Typeahead />`.

#### 20.3.0 (7 Oct 2025)
* Add: a border to a group, if the group is not the only child.

#### 20.2.0 (21 Jul 2025)
* Add: `maxMenuHeight` to typeahead to control the maximum size of the drop down menu.

#### 20.1.0 (14 Aug 2024)
* Add: `$cmds-g-animation-reveal` to typeahead open animation.

#### 20.0.0 (5 Aug 2024)
* Change: `--cmds-g-form-text-color` to `--cmds-g-form-field-text-color`.
* Change: `--cmds-g-form-background-color` to `--cmds-g-form-field-background-color`.
* Change: `--cmds-g-form-border-color` to `--cmds-g-form-field-border-color`.
* Change: `--cmds-g-form-hover-border-color` to `--cmds-g-form-field-hover-border-color`.
* Change: `--cmds-g-form-hover-shadow-color` to `--cmds-g-form-field-hover-shadow-color`.
* Change: `--cmds-g-form-focus-border-color` to `--cmds-g-form-field-focus-border-color`.
* Change: `--cmds-g-form-invalid-border-color` to `--cmds-g-form-field-invalid-border-color`.
* Change: `--cmds-g-form-invalid-hover-border-color` to `--cmds-g-form-field-invalid-hover-border-color`.

#### 19.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 18.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 18.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 17.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 16.2.0 (25 Aug 2023)
* Add: qa hooks for disabled and invalid.

#### 16.1.4 (21 Aug 2023)
* Fix: Set themable form text colour on Typeahead input when typing.

#### 16.1.2 (13 Jul 2023)
* Remove: CSS that was accidentally applied.

#### 16.1.1 (11 Jul 2023)
* Change: downgrade `react-select` version due to some kinks that need to be worked out. We will be incrementally updating the package in the near future to make upgrading have less friction.

#### 16.1.0 (11 Jul 2023)
* Change: Open component up to global theming with custom props.
* Change: Update `css-internal` and `FormHint` packages.

#### 16.0.1 (6 Jan 2022)
* Fix: Adjust height of button in `connectRight` to match height of Typeahead.

#### 16.0.0 (28 Sep 2022)
* Update: Focus state with existing CMDS focus ring style for consistency.
* Add: Hover state to introduce consistency.
* Remove: `version` property.

#### 15.0.0 (20 Jul 2022)
* Change: `react-select@5.4.0` is now included in the package. This will take the burden of upgrade away from the implementation and will now be absorbed by the library.

#### 14.1.1 (25 Nov 2021)
* Change: update dependency for `react-select@5.2.0` this library is external to the module, but defensively published as a breaking change.

#### 14.0.0 (22 Nov 2021)
* Skipped due to publishing issue.

#### 13.3.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 13.2.0 (26 Mar 2021)
* Add: `styles` property to allow custom styles from [React-select](https://react-select.com/styles) API. This customisation requires `typeaheadStyles` to be passed, e.g. `control: (typeaheadStyles) => ({...typeaheadStyles})`.

#### 13.1.0 (26 Mar 2021)
* Add: `description` property for a description that will appear below the Typeahead.

#### 13.0.0 (25 Mar 2021)
- Remove: `isNoOptionsTextVisible` boolean. You now no longer need this property as this is managed entirely by `noOptionsMessage`. If you need to turn this off now you would use:
`noOptionsMessage={() => null}`
- Fix: `noOptionsMessage` so that you can actually pass in the function which returns a string or null.
- Change: `noOptionsMessage` so it no longer depends upon `isNoOptionsTextVisible={false}`.

#### 12.0.0 (1 Dec 2020)

-   Remove: `makeAnimated` to allow entire text appear in the label and the ellipsis appears only depending on the width of the select field or from the parent level which has 30 max chars.

#### 11.0.1 (9 Sep 2020)

-   Fix: htmlFor id to match the input.

#### 11.0.0 (18 Aug 2020)

-   Remove: `allowNewText` prop as its functionality is no longer needed.
-   Change: Rename `hideNoOptions` to `isNoOptionsTextVisible` – this means that the value is reversed, i.e. `hideNoOptions={true}` is equal to `isNoOptionsTextVisible={false}`.

#### 10.1.1 (9 Jul 2020)

-   Fix: bad CSS property on focus shadow

#### 10.1.0 (8 Jul 2020)

-   Add: CSS Custom properties.

#### 10.0.2 (2 Jul 2020)

-   Fix: Make `isValidNewOption` optional.

#### 10.0.1 (26 Jun 2020)

-   Fix: Remove additional form-hint dependency causing an older version of form hint from being installed.

#### 10.0.0 (3 Jun 2020)

-   Change: (there was no real version 9 thanks to some publishing of @next versions) Typescript definition change to better surface and document React-select api

#### 8.0.0 (18 May 2020)

-   Change: Interface of Typeahead revamped to enable flexibility around our `react-select` wrapper. The philosophy of the change here is to provide styling and some custom configurations while getting out of the way of customisation. This will also make it easier to follow upgrades with react select.

Most of the interface can be found at `https://react-select.com/props`

Migration guide:

-   `data` becomes `options`
-   `customFilter` becomes `filterOption`
-   `isMenuOpen` becomes `menuIsOpen`

There is now 2 exports available

-   AutoSuggestTypeahead (used by step 1 currently)
-   Typeahead

#### 7.0.0 (13 May 2020)

-   Change: Update FormHint dependency.

#### 6.5.1 (23 Apr 2020)

-   Fix: Add `option` type for `defaultValue` to allow option from dataset to be used as a value.
-   Fix: Make `errorMessage` and `isValidNewOption` optional.

#### 6.5.0 (10 Mar 2020)

-   Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 6.4.1 (7 Feb 2020)

-   Fix: [#1004](https://git.campmon.com/CMDS/cmds/issues/1004) Allow to highlight and select the text in the input field ([@yzein](https://git.campmon.com/yzein))

## [6.4.0] - 2020-01-31

### 💅 Enhancement

-   Add `hideNoOptions` prop to the Creatable Typeahead
-   Pass the blur FocusEvent parameter into the onBlur handler & prop when using a Creatable Typeahead
-   Make `isMenuOpen` prop optional

## [6.3.1] - 2020-01-30

### 🐛 Bug fix

-   Remove updating state in creatableHandleInputChange

## [6.3.0] - 2020-01-30

### 💅 Enhancement

-   Allows new options to be created in the Typeahead menu
-   Add new prop, isMenuOpen, to always open the dropdown menu
-   Exposes onBlur and onFocus (e.g., for displaying a tooltip)

## [6.2.0] - 2020-01-22

### 💅 Enhancement

-   Add default value that resets on isInvalid

## [6.1.3] - 2020-01-16

### 🐛 Bug fix

-   Fix publishing issue

## [6.1.2] - 2020-01-16

### 🐛 Bug fix

-   Fix publishing issue

## [6.1.1] - 2020-01-16

### 🐛 Bug fix

-   Fix the Typescript issues (temporarily for now with `any`)

## [6.1.0] - 2020-01-15

### 💅 Enhancement

-   Add a prefix text in the input field
-   Hide the `No Options` in the dropdown option

#### 6.0.0 (11 Nov 2019)

-   Add: `connectRight` prop to add a component or element to the right of the component.
-   Update: Adjust visual appearance of error state.
-   Change: Increase height to 46px.

#### 5.4.0 (17 Oct 2019)

-   Add: Custom filtering options

#### 5.3.0 (8 Oct 2019)

-   Change: Update background color of menu to be white.

#### 5.2.0 (16 Sep 2019)

-   Add: Error state.
-   Add: Disabled state.

#### 5.0.0 (6 Sep 2019)

-   Change: Update dependencies for improved functionality.

#### 4.1.1 (5 Jun 2019)

-   Add: External dependency for `form-hint`.

#### 4.0.0 (18 Jan 2019)

-   Change: Rewrite component in Typescript with Type definitions.

#### 3.1.0 (12 Dec 2018)

-   Update: `id` property to be required.

#### 3.0.0

-   Change: extract CMDS dependency as peer dependency to prevent CSS overlap

#### 2.2.0

-   Add: classname extension
-   Add: qa hook by default
-   Add: id to be passed to input

#### 2.1.1

-   Typeahead now uses CMDS form hint and cmds input css

#### 2.0.0

-   Update typeahead to use CMDS input

#### 1.0.0

-   🎉 Initial Release
