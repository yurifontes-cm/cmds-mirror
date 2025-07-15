#### 21.2.0 (15 Jul 2025)
* Add: `hasFieldSizing` which will enable `field-sizing: content`.

#### 21.1.0 (15 Jul 2025)
* Add: `labelSlot` to provide an option to add in tooltips next to the label.

#### 21.0.0 (11 Mar 2025)
* Change: Remove types extending HTML Textarea props for compatibility.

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

#### 16.2.0 (13 Sep 2023)
* Add: `counterPosition` to be able to position the counter at the top.
* Add: qa hooks based on disabled and invalid.

#### 16.1.2 (10 Jul 2023)
* Fix: Point internal custom property fallback to correct global variable.

#### 16.1.1 (10 Jul 2023)
* Fix: Point internal custom property fallback to correct global variable.

#### 16.1.0 (5 Jul 2023)
* Change: Open component up to global theming with custom props.
* Change: Update `css-internal` and `FormHint` packages.
* Remove: Unnecessary Solar declarations.
* Remove: Unused variables.

#### 16.0.0 (16 Dec 2022)
* Change: Externalise `@solar/react-textarea` dependency.

#### 15.0.0 (7 Dec 2022)
* Change: Update internals to use our @solar library.
* Change: Remove HTML Textarea props extension of type.

#### 14.0.0 (29 Sep 2022)
* Add: Hover state to introduce consistency.
* Remove: `version` property.

#### 13.0.0 (23 Sep 2022)
* Update: Focus state with existing CMDS focus ring style for consistency.

#### 12.3.0 (11 Jan 2022)
* Add: `counterSlot` for the ability to provide a customised counter.

#### 12.2.0 (11 Jan 2022)
* Add: `toolbarSlot` for the ability to add toolbar actions under the text input.
* Add: New `size`, `x-large`.

#### 12.1.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 12.0.0 (21 Feb 2021)
* Change: update `forwardRef` types.

#### 11.2.1 (20 Jan 2021)

-   Fix: Remove the gap underneath the `textarea`

#### 11.2.0 (30 Nov 2020)

-   Add: Ability to use `onBlur` `onMouseUp` and `onMouseDown` on `Textarea`

#### 11.1.0 (26 Nov 2020)

-   Fix: Add condition to properly hide hints area when there is nothing to show.

#### 11.0.1 (12 Aug 2020)

-   Fix: Change `onChange` type definition to use HTMLTextAreaElement.

#### 11.0.0 (3 Aug 2020)

-   Change: Replace use of children text by making `value` prop available. `onChange` will be passed to the component.
-   Remove: `isFocused` prop. Use `autoFocus` instead.

#### 10.0.0 (13 Jul 2020)

-   Change: `forwardRef` implementation wasn't working as intended, altered to correctly forward the ref to the textarea. This is a precautionary major version bump, as this also converts the `Textarea` component from class to function based.

#### 9.1.0 (8 Jul 2020)

-   Add: Css Custom properties.

#### 9.0.1 (26 Jun 2020)

-   Remove: @cmds/form-hint dependency

#### 9.0.0 (25 Jun 2020)

-   Add: `ref` to expose the textarea.

#### 8.1.0 (15 Jun 2020)

-   Add: `height` with three values, `small`, `medium` and `large`.

#### 8.0.0 (20 May 2020)

-   Remove: `errorblock` and `showRequiredStar` as these props are deprecated.

#### 7.0.0 (12 May 2020)

-   Change: Update FormHint dependency.

#### 6.4.0 (29 Apr 2020)

-   Add: Add the couter

#### 6.3.0 (24 Apr 2020)

-   Change: Update `description` to be ReactNode type.

#### 6.2.0 (10 Mar 2020)

-   Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 6.1.2 (4 Dec 2019)

-   Fix: Align `box-shadow` style with other form elements.
-   Fix: Apply transition to shadow.
-   Fix: Required star color.

#### 6.1.0 (20 Nov 2019)

-   Add: resize prop to set resize values of the textarea

#### 6.0.0 (18 Nov 2019)

-   Change: Remove `className` prop.

#### 5.0.0 (21 Aug 2019)

-   Change: Update font size to match that of Input component.

#### 4.0.3 (11 Jun 2019)

-   Fix: Error state and focused error state.

#### 4.0.2 (5 Jun 2019)

-   Add: External dependency for `form-hint`.

#### 4.0.0 (18 Jan 2019)

-   Change: Rewrite component in Typescript with Type definitions.

#### 3.1.0 (12 Dec 2018)

-   Update: `id` property to be required.

#### 3.0.0

-   Change: extract CMDS dependencies as peerDependency to prevent CSS overlap

#### 2.0.0

-   Change: move props extension to before controlled props to prevent sledgehammering
-   Add: qa hook by default
-   Change: move className extension to the top level

#### 1.0.2 (10 May 2018)

-   Update dependencies.

#### 1.0.0 (23 April 2018)

-   🎉 Initial Release
