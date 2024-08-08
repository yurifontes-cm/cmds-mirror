#### 17.0.0 (6 Aug 2024)
* Change: `--cmds-g-color-focus` to `--cmds-g-form-focus-outer-ring-color` for outer focus ring.
* Update: `css-internal` package.

#### 16.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 15.0.0 (22 Dec 2023)
* Remove: `isIndeterminate` property. The CSS for this had been removed many versions ago, so no changes were applied with this prop.

#### 14.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 14.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 13.0.0 (12 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 12.3.0 (25 Aug 2023)
* Add: state based qa hook for checked and disabled.

#### 12.2.1 (14 Aug 2023)
* Fix: Restore `--cmds-interface-checkbox-label-font-size` custom property that was deleted.

#### 12.2.0 (17 Jul 2023)
* Change: Replace local custom properties with global custom properties for form control styling.
* Update: `css-internal` package.

#### 12.1.0 (14 Jul 2023)
* Add: Assign global custom property `--cmds-g-color-text-primary` to label text color.
* Add: Assign global custom property `--cmds-g-color-focus` to outer focus ring.
* Add: CSS custom properties for global theming/customisation.
* Update: `css-internal` package.

#### 12.0.1 (15 Jun 2023)
* Fix: How checkbox box and tick respond to increased browser font size.

#### 12.0.0 (16 Dec 2022)
* Change: Externalise `@solar/react-checkbox` dependency.
* Fix: Adjust top spacing for 20px size.

#### 11.0.3 (13 Dec 2022)
* Fix: Sibling spacing restored.

#### 11.0.1 (13 Dec 2022)
* Fix: Standard html input props will now properly apply.

#### 11.0.0 (6 Dec 2022)
* Change: re-do the internals of CMDS checkbox to use our @solar library. This is a defensive breaking change, and does not change the interface at all.

#### 10.2.1 (11 Nov 2022)
* Fix: Ensure size doesn't override the font size label variable

#### 10.2.0 (11 Nov 2022)
* Add: CSS variable for font size of lable `--cmds-interface-checkbox-label-font-size`

#### 10.1.5 (30 Oct 2022)
* Fix: Checkbox now correctly outputs ES Modules.

#### 10.1.4 (25 Oct 2022)
* Fix: add qaHook for `choice-label` as an intermediate upgrade step to prevent regressions.

#### 10.1.2 (7 Oct 2022)
* Fix: hit area for checkbox when the checkbox is at size `20`

#### 10.1.0 (21 Sep 2022)
* Add: `size` property - defaults to `16` with option for larger checkbox `20` in rarer cases.

#### 10.0.0 (14 Sep 2022)
* Change: Recreate `<Checkbox>` from `<Choice>`.

#### 9.1.3 (5 Jun 2019)
Add: External dependency for `form-hint`.

#### 9.1.2 (12 Mar 2019)
* Fix: Add `defaultChecked` to props list.

#### 9.1.1 (11 Mar 2019)
* Fix: Add missing types.

#### 9.1.0 (11 Mar 2019)
* Update: Add `CheckboxGroup` wrapper component.

#### 9.0.0 (18 Jan 2019)
* Change: Rewrite component in Typescript with Type definitions.

#### 8.1.0 (12 Dec 2018)
* Update: `id` property to be required.

#### 8.0.0 (27 Nov 2018)
* Update CSS for improved browser consistency.

#### 7.0.0
* Change: externalize peer dependencies within CMDS to prevent CSS overlap

#### 6.0.0
* Change: extended props are now moved to the beginning, so they can't sledgehammer controlled props
* Add: qa-hook by default
* Change: class name extension has been moved to the very top level of the component

#### 5.0.0
* Add `display: flex` to checkbox inner to allow for wrapping scenarios of the checkbox label
* Add: `top: 0.0975rem` to allow the checkbox to sit lined up with the first line of text
* Add: css `break-word` capability to the label to handle extremely long strings

#### 4.0.0 (3 Aug 2018)
* Remove ability to extend the component’s wrapper. `className` can still be used to extend the classes of the checkbox input itself.
* Rename `requiredStar` to `showRequiredStar`.

#### 2.0.0 (11 Jan 2018)
* CSS dependencies updated.

#### 1.0.1 (28 Nov 2017)
* Fix documentation for invalid example.

#### 1.0.0 (24 Nov 2017)
* 🎉 Initial Release