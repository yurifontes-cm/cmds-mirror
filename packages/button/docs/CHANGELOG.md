#### 27.2.1 (21 May 2025)
* Fix: Change default for `--cmds-interface-button-width` to `fit-content`.

#### 27.2.0 (16 May 2025)
* Add: New custom prop `--cmds-interface-button-width`.

#### 27.1.0 (17 Jul 2024)
* Update: Use global custom prop `--cmds-g-color-link-destructive` and `--cmds-g-button-link-destructive-hover-text-color` for `link-destructive` appearance.
* Add: New custom props `--cmds-interface-button-flat-primary-box-shadow` and `--cmds-interface-button-flat-primary-hover-box-shadow` for primary button box shadow.

#### 27.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 26.0.1 (18 Jan 2024)
* Fix: Make inner focus ring for “clear” icon button match active background colour in filter button.

#### 26.0.0 (27 Dec 2023)
* Remove: `none` appearance and `isIconOnly` from Button. Use IconButton for a button designed for an icon only.

#### 25.1.0 (20 Dec 2023)
* Add: Pass `id` to internal button in FilterButton.

#### 25.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 25.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 24.1.0 (13 Dec 2023)
* Add: `--cmds-interface-filter-button-padding` custom property for access to FilterButton padding.

#### 24.0.3 (12 Dec 2023)
Fix: Add `type="button"` to FilterButton.

#### 24.0.2 (8 Dec 2023)
* Fix: Use `span` element instead of `div` for button internals.

#### 24.0.1 (1 Nov 2023)
* Fix: Update font weight for primary button from medium to normal. This is to avoid incorrect font weight from updating the css-internal package and should not actually have any visual change.

#### 24.0.0 (12 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 23.1.0 (25 Aug 2023)
* Add: `qa hooks` for `loading` and `disabled` states.

#### 23.0.0 (14 Aug 2023)
* Change: Version bump for previous publish.

#### 22.3.1 (17 Jul 2023)
* Fix: Explicitly set hover, focus, and active text colour on `flat-primary` button to match resting text colour.
* Update: `css-internal` package.

#### 22.3.0 (14 Jul 2023)
⚠️ This version contains breaking changes. Some `--cmds-interface-button-` and `--cmds-interface-icon-button-` prefixed properties were removed and replaced with global custom properties which can be located in the Theming tab of the documentation.
* Change: Open component up to global theming with custom props.
* Update: `css-internal` package.

#### 22.2.0 (21 Jun 2023)
* Add: `isBlock` to enable the IconButton to manage added white space to implementations.

#### 22.1.0 (1 Jun 2023)
* Add: New custom property to IconButton to adjust padding in `none` appearance.

#### 22.0.1 (20 Jan 2023)
* Remove: `aria-live="polite"` as it is not required for a button UI, and gave screen reader users a poor experience.

#### 22.0.0 (16 Dec 2022)
* Change: Externalise `@solar/react-link` and `@solar/react-button` dependencies.

#### 21.0.0 (12 Dev 2022)
* Update: use `@solar/react-link` and `@solar/react-button` components in Button and IconButton

#### 20.2.0 (17 Aug 2022)
* Update: Disabled buttons no longer have selectable text.

#### 20.1.0 (3 Aug 2022)
* Update: Add focus ring to IconButton with `simple` appearance.

#### 20.0.0 (22 Jul 2022)
* Update: make `appearance` a required property.
* Update: make Button `appearance` default `flat-primary`.

#### 19.1.0 (20 Jul 2022)
* Add: `flat-primary` appearance.

#### 19.0.0 (19 Jul 2022)
* Update: Line height of `text` and `outline` appearances.
* Update: Padding of `text` and `outline` appearances for `small` size.

#### 18.9.0 (15 Jul 2022)
* Add: Optional `hasFocusVisible` property to turn on focus depending on the user’s input device. Turning this on will only persist focus state when the keyboard input is used.

#### 18.8.1 (25 May 2022)
* Fix: Add `display: block` to `svg` elements inside of `IconButton` to remove unwanted whitespace.

#### 18.8.0 (6 May 2022)
* Change: Update padding of `text` and `outline` buttons for easy migration path.
* Fix: Bug introduced in 18.5.1 that caused incorrect `font-size` on small primary button.
* Fix: Bug where icon shrinks at smaller sizes in Button.

#### 18.7.0 (4 May 2022)
* Add: `simple`, `primary`, and `secondary` appearances to IconButton with additional custom props.

#### 18.6.0 (2 May 2022)
* Add: `--cmds-interface-button-icon-size`, `--cmds-interface-button-icon-spacing`, and `--cmds-interface-button-icon-link-spacing` custom properties to assist in creating responsive buttons.

#### 18.5.2 (28 Apr 2022)
* Fix: Make focus state of `link-destructive` appearance match text color.

#### 18.5.1 (28 April 2022)
* Fix: issue where font-size was applied to link style, moving variable to affect primary only.

#### 18.5.0 (14 April 2022)
* Add: `--cmds-interface-button-font-size` custom property.

#### 18.4.3 (5 April 2022)
* Fix: Missing hover state on primary button due to CSS specificity issue.

#### 18.4.0 (14 Feb 2022)
* Add: `onKeyDown` to button types to enable menu button style patterns.

#### 18.3.0 (8 Feb 2022)
* Add: alias for `danger` buttons which have been deprecated, if `cmds-button--danger` appears as a class it will show the primary button styles.

#### 18.2.0 (1 Feb 2022)
* Add: Ability to add icon alongside text for link appearances.

#### 18.1.1 (28 Jan 2022)
* Fix: Incorrect import in FilterButton.

#### 18.1.0 (25 Jan 2022)
* Add: Custom props to control the appearance of the primary button.

#### 18.0.1 (8 Dec 2021)
* Fix: Bug where icon shrinks at smaller sizes in FilterButton.

#### 18.0.0 (6 Dec 2021)
* Change: Buttons no longer wrap when there is not enough space, this will prevent the UI from collapsing in an undesirable manner.

#### 17.2.0 (17 Nov 2021)
* Add: New `FilterButton` export.

#### 17.1.0 (18 Oct 2021)
* Add: New `IconButton` export. To be used instead of `isIconOnly={true}`.

#### 17.0.5 (30 Sep 2021)
* Change: Remove old method of using `childrenArray` to display icons with text. Use `iconSlotLeft` or `iconSlotRight` instead.
* Fix: Apply more specific style to remove background gradient image on disabled primary button.

#### 16.0.4 (9 Jul 2021)
* Fix: Update disabled state of `appearance="primary"` to have a grey background.

#### 16.0.3 (8 Jul 2021)
* Fix: Further adjustments for CSS specificity to ensure correct focus styles.
* Remove: Unused CSS variables.

#### 16.0.2 (8 Jul 2021)
* Fix: Adjust CSS specificity to ensure correct focus styles.
* Remove: Legacy version for focus styles as the current version is an improvement.

#### 16.0.1 (7 Jul 2021)
* Change: Move `next` styles to `current` version flag, and move existing styles to `legacy` version flag.

#### 15.2.0 (30 Jun 2021)
* Add: `iconSlotLeft` and `iconSlotRight` to add icons alongside the button text.

#### 15.1.0 (27 Jun 2021)
* Add: New button primary, secondary and link focus styles under the `next` version flag.

#### 15.0.0 (10 May 2021)
* Remove: `danger` appearance.

#### 14.1.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 14.0.1 (10 Mar 2021)
* Fix: Condition for `form` property that was causing a console error.

#### 14.0.0 (21 Feb 2021)
* Change: update `forwardRef` types.

#### 13.3.0 (1 Feb 2021)
* Add: New appearances, `outline` and `text`.

#### 13.2.0 (30 Jan 2021)
- Add: `autoFocus` support for `Button`.

#### 13.1.0 (20 Oct 2020)
- Add: `form` attribute to allow button to be attached to a form it is not within.

#### 13.0.0 (18 Aug 2020)
- Remove: `isDisabled` prop as this is now deprecated. Use `disabled` instead.

#### 12.0.0 (13 Jul 2020)
- Change: `forwardRef` was not working as intended, this is a reimplementation of `forwardRef` so the breaking version is a precaution.

#### 11.1.0 (8 Jul 2020)
- Add: CSS Custom properties

#### 11.0.1 (7 Jul 2020)
- Fix: Appearance prop was marked as mandatory, it is now optional

#### 11.0.1 (7 Jul 2020)
- Fix: Types were not optional that should have been.

#### 11.0.0 (7 Jul 2020)
- Change: add forwardRef to Button component

#### 10.0.0 (23 Apr 2020)

-   Fix: Apply spacing between icon and text when icon has a wrapper.

#### 9.3.7 (21 Apr 2020)

-   Fix: Apply transparent border to disabled link button appearance.

#### 9.3.1 (3 Apr 2020)

-   Add: type onFocus and onBlur.

#### 9.3.0 (13 Mar 2020)

-   Add: `disabled` prop to replace `isDisabled` when deprecated in future major version.
-   Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 9.2.2 (12 Feb 2020)

-   Fix: Apply underline to appearances `link` and `link-secondary` to emulate the same behaviour as anchor links.

#### 9.2.0 (21 Nov 2019)

-   Change: remove aria label.

#### 9.1.0 (21 Nov 2019)

-   Add: link-destructive appearance

#### 9.0.0 (19 Nov 2019)

-   Change: remove className prop from button
-   Change: the default behaviour of the button component now sets type to 'button'

#### 8.0.0 (12 Nov 2019)

-   Change: Adjust border-radius of Button.

#### 7.3.0 (12 Nov 2019)

-   Change: Apply disabled appearance when Button is loading.

#### 7.2.4 (12 Nov 2019)

-   Fix: Adjust height of Button with text and icon.

#### 7.2.3 (6 Nov 2019)

-   Fix: Remove whitespace around icon when used in a Button.

#### 7.1.0 (16 Aug 2019)

-   Change: Remove `none` appearance option and apply automatically when `isIconOnly` is set to `true`.

#### 7.0.9 (13 Jun 2019)

-   Fix: Update background transition timing.

#### 7.0.8 (12 Jun 2019)

-   Fix: Update background transition timing.

#### 7.0.7 (11 Jun 2019)

-   Fix: Update hover gradient.

#### 7.0.0 (18 Jan 2019)

-   Change: Rewrite component in Typescript with Type definitions.

#### 6.4.2 (02 Jan 2019)

-   Fix: Update CSS for loading state to avoid clashing styles.

#### 6.4.1 (02 Jan 2019)

-   Fix: Button link alignment within paragraph in IE11.

#### 6.4.0 (12 Dec 2018)

-   Update: `id` property to be required.

#### 6.3.0 (10 Dec 2018)

-   Add `isLoading` property for applying a loading state.

#### 6.2.0

-   Add 'full' to size prop, this gives the button a 100% width and aligns its text to the center.

#### 6.1.0

-   Minor change: update the bg color of the secondary button for better visibility on focus.

#### 6.0.0

-   Breaking change: make Icon dependency a peer dependency to prevent CSS overlap and reduce overall file size

#### 5.1.0

-   Update the button to have a qa hook by default

#### 5.0.0

-   Update the design of CMDS secondary button, this is now a white button.

#### 3.1.1

-   Chained selector patch for `link-secondary` due to compiler reordering CSS selectors.

#### 3.1.0

-   Add new value for `appearance` property: `link-secondary`.

#### 3.0.0

-   Add underline to Button with `appearance="link"`.

#### 1.0.0

-   🎉 Initial Release
