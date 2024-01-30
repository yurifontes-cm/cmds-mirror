#### 8.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 7.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 7.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 6.0.0 (12 Oct 2023)
* Update default color for the no-syntax version of Codeblock.

#### 5.0.0 (23 Aug 2023)
* Add: CSS custom properties for global theming/customisation.

#### 4.0.1 (12 Jan 2023)
* Update: Syntax highlighting colours to have higher contrast with background.

#### 4.0.0 (9 Jan 2023)
* Update: Improve screen reader experience.

#### 3.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 2.0.2 (19 Jan 2022)
* Fix: Various CSS bugs and improvements.

#### 2.0.1 (18 Jan 2022)
* Fix: Update positioning and line height of compact density for single line type.

#### 2.0.0 (17 Jan 2022)
* Change: Update component to be function-based.
* Add: New `density` property to provide compact density.
* Update: Apply hover and focus state of CMDS Button to Codeblock button.

#### 1.3.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 1.2.1 (9 Jul 2020)
* Fix: Make some Custom property namespaces more unique to codeblock

#### 1.2.0 (8 Jul 2020)
* Add: CSS Custom properties

#### 1.1.2 (2 Jul 2020)
* Fix: copy button would submit forms because of a lack of type="button". Add type="button" to its buttons.

#### 1.1.1 (26 Jun 2020)
* Fix: Make `type` prop optional.

#### 1.1.0 (25 Jun 2020)
* Add: `type` prop to allow single line display of Codeblock contents.

#### 1.0.0 (23 Jun 2020)
* Add: `isScrollable` prop to allow content to be scrollable when `isButtonVisible={true}` or `language="none"`.

#### 0.5.1 (19 Mar 2020)
* Fix: Adjust visible “Copy” button to cater for non-wrapping long strings of text.

#### 0.5.0 (17 Mar 2020)
* Add: `isButtonVisible` prop to make “Copy” button visible at all times.
* Add: `qaOverride` prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 0.4.0 (2 Dec 2019)
* Add: `suffixText` prop to add a string immediately after the text to be copied. Only applicable when `language` is set to `none`.

#### 0.3.0 (29 Nov 2019)
* Add: Copy functionality.
* Update: Component dependencies.
* Update: Visual styling.
* Add: `none` option for `language` prop.

#### 0.2.0 (1 Oct 2019)
* 🎉 Initial Release
