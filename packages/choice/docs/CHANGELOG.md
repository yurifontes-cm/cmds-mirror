#### 11.0.0 (6 Aug 2024)
* Change: Checked icon colour from `#428cf4` to `#1a6ee4`.
* Change: `--cmds-interface-choice-heading-color` to `--cmds-g-color-text-primary`.
* Change: `--cmds-interface-choice-description-color` to `--cmds-g-color-text-secondary`.
* Change: `--cmds-g-form-text-color` to `--cmds-g-form-field-text-color`.
* Change: `--cmds-g-form-background-color` to `--cmds-g-form-field-background-color`.
* Change: `--cmds-g-form-border-color` to `--cmds-g-form-field-border-color`.
* Change: `--cmds-g-form-hover-border-color` to `--cmds-g-form-field-hover-border-color`.
* Change: `--cmds-g-form-hover-shadow-color` to `--cmds-g-form-field-hover-shadow-color`.
* Update: `css-internal` package.

#### 10.1.0 (12 Jul 2024)
* Update: Set label colour to use global custom property `--cmds-g-form-text-color`.

#### 10.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 9.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 9.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 8.0.0 (12 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 7.1.1 (25 Aug 2023)
* Fix: qa hooks were missing `is` and now have correctly have them.

#### 7.1.0 (25 Aug 2023)
* Add: state based qa hook for checked and disabled.

#### 7.0.0 (17 Aug 2023)
* Change: Replace local custom properties with global custom properties for form styling.
* Update: `css-internal` package.
* Remove: Unused CSS custom properties.
* Remove: CSS that is not needed as the styling is handled internally by Solar.
* Change: Adjust hover and focus states and border thickness to be more in line with other input interaction styles.

#### 6.0.0 (16 Dec 2022)
* Change: Externalise `@solar/choice-panel` dependency.

#### 5.0.3 (14 Dec 2022)
* Fix: Choice with `panel` appearance set label `align-items` to `start`
* Fix: Choice with `panel` appearance set label `height` to `100%`

#### 5.0.2 (13 Dec 2022)
* Fix: Choice padding of panel to 24px.

#### 5.0.1 (12 Dec 2022)
* Fix: Restore auto margin that existed for `Choice`.
* Fix: Incorrect padding for label.
* Fix: Add defensive `flex-shrink: 0` to icon.

#### 5.0.0 (7 Dec 2022)
* Change: Replace internals of Choice with `@solar/react-choice`.

#### 4.0.1 (4 Oct 2022)
* Remove: `none` and `list` from appearance types.

#### 4.0.0 (21 Sep 2022)
* Remove: `none` and `list` from `<Choice>` these are now handled by `<Checkbox>` and `<Radio>`

#### 3.1.0 (17 May 2022)
* Add: Badge slot for `panel`, `base-panel`, and `compact-panel` appearances.

#### 3.0.0 (25 Feb 2022)
* Update: Add improved resting and selected states for `compact-panel` appearance.
* Remove: `isCheckboxVisible` functionality as checkboxes in compact panels show at all times.

#### 2.12.0 (23 Feb 2022)
* Update: Add clearer focus states.

#### 2.11.0 (2 Feb 2022)
* Add: Custom CSS properties for added flexibility for `panel` and `base-panel` appearances

#### 2.10.0 (30 Jun 2021)
* Add: New `next` version:
    * Change: Update visual appearance, hover states, and focus states of `panel`, `compact-panel` and `base-panel` appearances.
    * Change: Update iconography for `panel` and `compact-panel` appearances.
* Add: Flag `isCheckboxVisible` functionality for deprecation; both radio and checkbox types in the `compact-panel` appearance have visible iconography.

#### 2.9.2 (31 May 2021)
* Fix: Disabled choice shows the default cursor.

#### 2.9.1 (5 May 2021)
* Fix: Issue where Choice panels don't work well in a flex grid.

#### 2.9.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 2.8.0 (1 Feb 2021)
* Add: `autoFocus` to inputs created by `Choice`.

#### 2.7.0 (28 Jan 2021)
* Add: `ariaLabel` property to allow an accessible label to be added to the component when the `label` is not a string.

#### 2.6.3 (04 Jan 2021)

-   Add: Added the disabled style to radio and checkbox.

#### 2.6.2 (27 Oct 2020)

-   Fix: Update highlight background color to use css-internal token.

#### 2.6.1 (22 Oct 2020)

-   Fix: Make sure `base-panel` has a clear focus state when you tab to the group.

#### 2.6.0 (21 Oct 2020)

-   Add: `base-panel` appearance, an extensible version of the panel that will allow you to build Choice-like interface with only the panel and its active state and no tick.

#### 2.5.1 (31 Aug 2020)

-   Fix: Correctly apply `hideLabel` to panel appearances.
-   Fix: Move dependencies with CSS into peer dependencies.

#### 2.5.0 (8 Jul 2020)

-   Add: CSS custom properties

#### 2.4.1 (2 Jun 2020)

-   Fix: Add `display: block` to the checkbox svg to align with tick icon.

#### 2.4.0 (7 May 2020)

-   Add: `isCheckboxVisible` property for panel appearance to make checkbox visible when not checked.

#### 2.3.0 (4 May 2020)

-   Add: Clear keyboard focus state for radio and checkbox types in default and list appearances.

#### 2.2.0 (26 Mar 2020)

-   Add: isIndeterminate prop, this prop is to show the indeterminate (visual only).

#### 2.1.0 (23 Mar 2020)

-   Add: CSS theme for `envelope-bridge` supplied by the `<ThemeSwitcher>` component.
-   Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 2.0.6 (18 Nov 2019)

-   Fix: allow `defaultChecked` in Choice

#### 2.0.1 (23 Oct 2019)

-   Fix: Reduce spacing from sibling margin to 1rem

#### 2.0.0 (2 Oct 2019)

-   Update: Add margin to sibling Choices.

#### 1.0.0 (30 Aug 2019)

-   Update: Add custom styling to component inputs.

#### 0.5.2 (22 Aug 2019)

-   Fix: Add CSS class to ChoiceGroup.

#### 0.5.0 (22 Aug 2019)

-   Add: ChoiceGroup feature for indeterminate checkbox.
-   Add: `hideLabel` prop to hide label.
-   Fix: Remove specific background color.

#### 0.4.1 (20 Aug 2019)

-   Fix: Explicitly set label color.

#### 0.4.0 (19 Aug 2019)

-   Add: New appearance `list`.
-   Add: `height` and `width` on inputs to normalise them across browsers.
-   Fix: Correct ARIA attribute to `aria-label`.

#### 0.3.0 (14 Aug 2019)

-   Add: New type `checkbox`.

#### 0.2.0 (19 Jul 2019)

-   🎉 Initial Release
