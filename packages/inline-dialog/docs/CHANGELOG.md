#### 9.0.0 (14 Aug 2024)
* Change: box-shadow to point to `--cmds-g-shadow-level-popup` and add animation `$cmds-g-animation-reveal` to popup.

#### 8.0.0 (6 Aug 2024)
* Change: `--cmds-interface-inline-dialog-box-background-color` to `--cmds-g-color-background-popup`.
* Change: `--cmds-interface-inline-dialog-box-border-color` to `--cmds-g-color-border-primary`.
* Update: `css-internal` package.

#### 7.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 6.1.0 (16 Jan 2024)
* Add: Custom property interface.

#### 6.0.0 (4 Jan 2024)
* Remove: `InlineDialogButton`. The CMDS [Button and FilterButton](https://cmds.campmon.com/#/components/button/examples) and the button element can be used as the trigger button for the dialog.

#### 5.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 5.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 4.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 3.0.0 (25 Nov 2022)
* Change: remove all external viewport functionality and bring it into the `InlineDialog` component to manage. 
* Add: management of left and right viewport, automatic offsets are applied that will keep the inline-dialog vertically `4px` from the trigger button vertically.

#### 2.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 1.1.4 (19 Jan 2022)
* Fix: `package.json` inconsistencies.

#### 1.1.1 (20 Jul 2021)
* Fix: Remove `min-width` CSS when `width` property is specified.

#### 1.1.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 1.0.0 (21 Feb 2021)
* Change: update `forwardRef` types.

#### 0.5.0 (26 Nov 2020)
* Add: `width` prop to set the width of the box manually, defaults to `auto`.

#### 0.4.0 (5 Nov 2020)
* Add: `InlineDialogButton` export to make it easier to use a pre-packaged version of the button intended for Icons and Icons with text.

#### 0.3.0 (29 Oct 2020)
* Change: rename `triggerButtonSlot` to `buttonSlot`
* Change: Remove `triggerActiveClassName` and `triggerClassName` these are no longer required.
* Change: make the type for the `buttonSlot` strict to an html button element
* Fix: the way we work out `availableSpaceBottom` and `availableSpaceTop` to factor in the button element.
* Add: helper booleans in `ViewportData`: `isOutOfBoundsTop` and `isOutOfBoundsBottom` will factor in a 48px collision buffer to the edge of the screen as well as the availableSpace.
* Remove: `triggerRef` as this is no longer used or necessary.
* Remove: `enableCloseOnDialogClick` as we aren't supporting the uncontrolled version anymore.

#### 0.2.0 (27 Oct 2020)
* Add: external for dom-focus so it can be updated independently.

#### 0.1.1 (14 Jul 2020)
* Fix: ref now works correctly for the dialog.

#### 0.1.0 (8 Jul 2020)
* Add: Css Custom properties.

#### 0.0.1 (1 Jul 2020)
* Initial publish