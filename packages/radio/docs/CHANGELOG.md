#### 11.0.0 (6 Aug 2024)
* Change: `--cmds-g-color-focus` to `--cmds-g-form-focus-outer-ring-color` for outer focus ring.
* Update: `css-internal` package.

#### 10.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 9.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 9.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 8.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 7.3.0 (25 Aug 2023)
* Add: qa hooks on disabled and checked.

#### 7.2.0 (17 Jul 2023)
* Change: Replace local custom properties with global custom properties for form control styling.
* Update: `css-internal` package.

#### 7.1.0 (14 Jul 2023)
* Add: Assign global custom property `--cmds-g-color-text-primary` to label text color.
* Add: Assign global custom property `--cmds-g-color-focus` to outer focus ring.
* Add: CSS custom properties for global theming/customisation.
* Update: `css-internal` package.

#### 7.0.1 (15 Jun 2023)
* Fix: Radio box now scales correctly with text size.

#### 7.0.0 (16 Dec 2022)
* Change: Externalise `@solar/radio` dependency.
* Fix: Adjust top spacing for 20px size.

#### 6.0.3 (12 Dec 2022)
* Fix: Sibling spacing restored.

#### 6.0.0 (7 Dec 2022)
* Change: Replace internals of CMDS Radio with `@solar/react-radio`.

#### 5.1.2 (30 Oct 2022)
* Fix: Radio now correctly exports Es modules.

#### 5.1.1 (25 Oct 2022)
* Fix: added in `qa-choice-label` hook to reduce upgrade friction from `<Choice>` with regression tests.

#### 5.1.0 (21 Sep 2022)
* Add: `size` property - defaults to `16` with option for larger checkbox `20` in rarer cases.

#### 5.0.0 (16 Sep 2022)
* Change: Extract `<Radio>` out of `<Choice>` component

#### 4.0.0 (18 Jan 2019)
* Change: Rewrite component in Typescript with Type definitions.

#### 3.1.0 (12 Dec 2018)
* Update: `id` property to be required.

#### 3.0.0
* Change: props extension is now before controlled props so we don't sledgehammer intentional props
* Add: qa hook by default
* Add: className extension at top level of component

#### 2.1.0
* Add: css `break-word` to all labels

#### 2.0.0
* Replace the defaultChecked prop with checked, checked will only apply if it is true

#### 1.0.0 (23 Feb 2018)
* Remove functionality for error message.
* Update documentation.

#### 0.2.0 (23 Feb 2018)
* 🎉 Initial Release