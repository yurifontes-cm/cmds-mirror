#### 16.0.0 (11 Mar 2025)
* Change: Remove types extending HTML Input props for compatibility.

#### 12.0.0 (5 Aug 2024)
* Change: `--cmds-toggle-label-text-color` to `--cmds-g-form-label-color`.

#### 11.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 11.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 10.0.0 (13 Oct 2023)
* Update: Label text colour from `#5d5d65` to `#2a2941`.
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 9.2.0 (25 Aug 2023)
* Add: qa hooks for disabled and checked.

#### 9.1.0 (13 Jul 2023)
* Change: Improve custom property usage for theming.
* Update: `css-internal` package.
* Change: Use CMDS variable for property that was defaulting to Solar’s default colour.

#### 9.0.2 (15 Jun 2023)
* Fix: Improve how the toggle handles an increased browser text zoom.

#### 9.0.1 (6 Jan 2023)
* Fix: Improve screen reader experience by removing redundant `aria-label` as label is always visible to a screen reader.

#### 9.0.0 (16 Dec 2022)
* Change: Externalise `@solar/react-toggle` dependency.

#### 8.0.0 (6 Dec 2022)
* Change: Update internals to use our @solar library.
* Remove: `version` property.

#### 7.0.0 (20 Sep 2022)
* Remove: `space-between` behaviour for toggle and label.
* Remove: `appearance` property.
* Change: Deprecate default appearance.
* Change: The default appearance is what was previously the `slider` appearance.
* Change: Reduce opacity of label when disabled.

#### 6.7.6 (26 Apr 2022)
* Fix: Increase specificity of CSS to ensure space between toggle control and label.

#### 6.7.1 (10 Nov 2021)
* Fix: `label` (which is actually a legend) to be clickable.

#### 6.7.0 (26 Oct 2021)
* Add: `orientation` prop to change the orientation (order) of the label and toggle.

#### 6.6.2 (29 Jun 2021)
* Update: Add hover and focus states for `slider` appearance.

#### 6.6.1 (29 Jun 2021)
* Update: `slider` appearance track color.
* Update: CSS class name that was not following BEM convention.

#### 6.6.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 6.5.0 (30 Nov 2020)
* Add: in `ToggleProps` make `onClick` and `onChange` optional, allow you to optionally use the event when using these callbacks.

#### 6.4.0 (25 Nov 2020)
* Add: New appearance, `slider`.

#### 6.3.1 (9 Jul 2020)
* Fix: Focus variable interpolation issue, className was still extensible when it was marked as removed in version 6.0.0

#### 6.3.0 (8 Jul 2020)
* Add: Css Custom properties.

#### 6.2.0 (10 Mar 2020)
* Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 6.1.0 (14 Jan 2020)
* Add: Style for disabled state.

#### 6.0.3 (12 Dec 2019)
* Fix: Remove left margin when `hideLabel={true}`.

#### 6.0.2 (4 Dec 2019)
* Fix: Label color to match other form elements.

#### 6.0.0 (28 Oct 2019)

* Change: remove className property

#### 5.0.0 (28 May 2019)

* Change: Remap `name` to `id`.
* Change: Update background colour of “off” state to increase colour contrast.
* Add: Focus state to component.
* Fix: Namespacing of component in CSS.

#### 4.0.0 (18 Jan 2019)

* Change: Rewrite component in Typescript with Type definitions.

#### 3.1.0 (12 Dec 2018)

* Update: `id` property to be required.

#### 3.0.0

* Remove: local state to manage aria label, instead tie it to checked attribute
* Add: onClick handler to allow for a 'pending' state, when the toggle has clicked and needs to make a request.
* Change: onChange no longer handles the checkbox internally, meaning its parent component will own the event which sets checked, removing the need for two sources of truth.

#### 2.1.0

* Add: onChange handler
* Add: extensible className
* Add: qa hook by default
* Add: classNames to the component

#### 2.0.1 (3 Aug 2018)

* Add component description.

#### 2.0.0 (2 Aug 2018)

* Rename `defaultChecked` prop to `checked`.

#### 1.0.0

* 🎉 Initial Release
