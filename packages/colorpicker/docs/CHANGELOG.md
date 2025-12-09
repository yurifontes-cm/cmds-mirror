#### 11.11.0 (4 Dec 2025)
* Add: `overridePopupHorizontalDirection` to colorpicker to force the horizontal direction the colorpicker opens.

#### 11.10.0 (2 Sep 2025)
* Add: `onSaveColor` to communicate when either a `mouseUp` or an `onBlur` occur in the colorpicker color map or the input to give a static point in time to capture a chosen color. This is designed to help with storing used colors or enabling `undo` actions.

#### 11.9.0 (25 Aug 2025)
* Add: `isDisabled` to disabled the colorpicker.

#### 11.8.0 (21 Jul 2025)
* Add: generic css `is-active` to `<Colorpicker>` and `<Swatchpicker>` to make it easier to manage z-index issues for apps using them.

#### 11.7.0 (25 Feb 2025)
* Update: Cursor for hue and hexalpha sliders to use `ew-resize` (reverted change).
* Fix: Add vertical orientation for hexalpha slider.

#### 11.6.0 (24 Feb 2025)
* Update: Cursor for hue sliders to use `pointer`.

#### 11.5.0 (3 Feb 2025)
* Add: `labelSlot` to add content next to label.

#### 11.4.0 (22 Jan 2025)
* Add: Swatch now reflects transparency.

#### 11.3.0 (30 Sep 2024)
* Add: ability to change output types. `hexalpha` can be added as an `outputType` which will produce a hex code with an alpha channel.

#### 11.2.0 (14 Aug 2024)
* Add: ability to style swatch border via `--cmds-interface-colorpicker-swatch-border-horizontal`, `--cmds-interface-colorpicker-swatch-border-bottom`, and `--cmds-interface-colorpicker-swatch-border-top`.
Fix: `ColorSwatch` input to properly be themed as intended.

#### 11.1.0 (14 Aug 2024)
* Add: `$cmds-g-animation-reveal` to popup.
 
#### 11.0.0 (13 Aug 2024)
* Change: popup background is now `--cmds-g-color-background-popup` and popup shadow is now `--cmds-g-shadow-level-popup`.
* Change: form field background is now `--cmds-g-form-field-background-color` and form field text color is now `--cmds-g-form-field-text-color`.

#### 10.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 9.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 9.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 8.0.1 (11 Dec 2023)
* Fix: casing of `Swatchpicker` file.

#### 8.0.0 (11 Dec 2023)
* Change: The input will now span the full width of its parent.
* Fix: allow for hex shorthand.

#### 7.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 6.2.0 (30 May 2023)
* Add: Viewport detection to `<SwatchPicker />` and `<ColorPicker />`.

#### 6.1.0 (29 May 2023)
* Add: `buttonSlot` to `<SwatchPicker />` to cover the email builder toolbar use case.

#### 6.0.0 (8 May 2023)
* Add: `<SwatchPicker />` child component, this uses the same interface as `<ColorPicker />` but is launched from a swatch button and contains the input inside of the colorpicker popup.
* Add: Touch and Keyboard support to the picker interface.
* Add: `hsl()` conversion capabilities to the `<Colorpicker />`
* Change: The Colorpicker no longer accepts `rgba`, this will be re-introduced (as well as hsla and hex with alpha) when we add the flag ability to do opacity in the future.
* Change: No longer accepts hex with alpha as input, it will revert to last valid colour if hex with alpha is used.
* Change: border around the swatch better responds to lighter colors.
* Change: many internals have been changed to address a bug discovered which affected the ability to move around darker colours introduced in `5.0.0`
* Change: `isColorpickerControlledOpen` renamed to `isColorPickerActive` for clarity.
* Fix: when hue slider gets to its max value, it no longer reverts to its min value.

#### 5.1.1 (27 Apr 2023)
* Fix: ensure custom property interfaces are correctly named with `cmds-interface-colorpicker` prefix.

#### 5.1.0 (26 Apr 2023)
* Add: `hueSliderOrientation` can be provided to give the hue slider a vertical orientation next to the color map.

#### 5.0.0 (3 Apr 2023)
* Change: `defaultColor` to `color`
* Change: underlying control of color property - the one passed in is now the source of truth.
* Add: ability to add content to the `Colorpicker` popup with `beforeMapSlot` and `afterMapSlot`.
* Add: ability for the `Colorpicker` to accept named colors
* Add: ability for the `Colorpicker` to be set outside of the `Colorpicker` via the `color` prop.

#### 4.0.0 (23 Mar 2023)
* Change: Underlying structure of the Colorpicker changes to a function component from a PureComponent - while this is very similar, this is defensively put under a breaking change.

#### 3.1.0 (29 Dec 2022)
* Add: improved focus state for `Colorpicker` input.

#### 3.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 2.5.1 (19 Oct 2021)
* Fix: picker would trigger close event when clicked on the edges. 
* Change: picker now relies on clickoutside for triggering close.
* Remove: `onblur` on the input and replace with event listener for tab key.

#### 2.5.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 2.4.0 (14 Aug 2020)
* Add: Ability to control the popup of colorpicker manually. Added `onInputClick` to callback when the input is focused, `onClose` a callback for whenever a close related event is triggered either by clicking outside, or hitting escape, and `isColorpickerControlledOpen` a boolean, to tell the colorpicker to open or close.

#### 2.3.0 (8 Jul 2020)
* Add: CSS Custom properties

#### 2.2.0 (10 Mar 2020)
* Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and ma

#### 2.1.3 (24 Feb 2020)
* Fix: leaky styles.

#### 2.1.2 (19 Nov 2019)
* Fix: versioning issue.

#### 2.1.1 (18 Nov 2019)
* Fix correctly updating the input field when selecting color from the colorpicker palette for the first render.

#### 2.1.0 (8 Nov 2019)
* Add new prop, `id`, `label` and `hideLabel` to display the label.
* Reduce the padding top and bottom to match the design.

#### 2.0.3 (17 Oct 2019)
* Spellcheck is set to false now so hex codes don't look like a spelling mistake
* Types are now up to date and don't use SFC

#### 2.0.2 (3 Oct 2019)
* Add the focus outline when focused in the input field.

#### 2.0.1 (30 Sep 2019)
* Add the border around the colorpicker box so it's visible when the white color is selected.

#### 2.0.0 (17 Sep 2019)
* Fix updating the color by typing the color value inside the input field.

#### 2.0.0 (17 Sep 2019)
* Update JSX/JS to TSX/TS
* Fix the input field not able to type in.
* Add a doc page for Colorpicker.

#### 1.0.4 (9 Sep 2019)
* Update the defaultColor state when re-rendered.
* Fix the click handler which allows to click on the color box too.
* Fix the initial color selected in the color picker.

#### 1.0.3 (5 Sep 2019)
* Return `rgb` instead of `rgba` which doesn't work on IE browsers.

#### 1.0.2 (3 Sep 2019)
* Update the z-index of `.colorpicker`

#### 1.0.1 (3 Sep 2019)
* Fix prepublish issue
* Change TS(X) to JS(X) to pass the test for now. Will change back to TS(X) in the near future version.

#### 1.0.0 (2 Sep 2019)
🚀 Initial Launch
