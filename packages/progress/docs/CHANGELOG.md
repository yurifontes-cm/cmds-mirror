#### 12.1.1 (30 Sep 2024)
* Fix: ensure that progress has a minimum and maxium in case calculations exceed in either direction.

#### 12.1.0 (6 Aug 2024)
* Update: Internal reference for description text colour.
* Update: `css-internal` package.

#### 12.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 11.0.2 (18 Jan 2024)
* Fix: Missing font weight for windows font stack.

#### 11.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 11.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 10.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 9.0.0 (15 Sep 2023)
* Add: `--cmds-interface-progress-animation-speed-infinite` to give control to the speed of the inifinite animation in cases where the progress bar and speed scale oddly.
* Change: naming convention on `animation` now correctly `--cmds-interface-progress-animation-speed-${name}`
* * Fix: Defensive fix to stop a possible scenario where switching between `isAnimated` true and false could cause the `false` condition to fill the entire bar.

#### 8.0.0 (11 Sep 2023)
* Change: rebuild `<Progress />` as pure html/css
* Change: `isPulsing` is now `isAnimated`, as there are now more than one animation styles
* Add: `animationStyle` can toggle between `pulsing` and `infinite`. `pulsing` is default.

#### 7.3.0 (25 Aug 2023)
* Add: qa hook based on state.

#### 7.2.1 (18 Aug 2023)
* Fix: Make `appearance`, `color`, and `stepMax` props optional.

#### 7.2.0 (14 Aug 2023)
* Fix: `--cmds-interface-progress-heading-text-color` custom property value that didn’t have a properly coded fallback.
* Update: `css-internal` package.
* Change: Rename internal CSS classes.

#### 7.1.0 (11 Jul 2023)
* Change: Open component up to global theming with custom props.
* Update: `css-internal` package.

#### 7.0.0 (5 Jun 2023)
* Change: Update component to be function-based.
* Remove: `children` property.
* Add: `type` property to determine if Progress is used to visually indicate `steps` in a flow or `loading` of a process.

#### 6.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 5.4.1 (25 Jan 2021)
* Remove: import of button css in progress.

#### 5.4.0 (15 Sep 2021)
* Add: `speed` prop to provide the transition duration: `slow`, `base`, `fast`, `instant`.

#### 5.3.0 (6 May 2021)
* Add: `ariaLabel` prop to provide an accessible name to the progress bar.

#### 5.2.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 5.1.0 (9 Feb 2021)
- Add: `theme` setup for Progress to customize track `color`, `background-color`, `stroke-width`, and `border-radius`.

#### 5.0.0 (9 Feb 2021)

-   Fix: Remove `children` from Preview.
-   Fix: Remove `children` from Typescript interface.
-   Add: Add CMDS warning message if `children` is used.

#### 4.4.0 (25 Sep 2020)

-   Add: New `isPulsing` value to props.

#### 4.3.1 (20 Aug 2020)

-   Change: Do not display `descriptionSlot`, `percentSlot` and `actionSlot` if the `appearance` is `line-top`.

#### 4.3.0 (19 Aug 2020)

-   Add: `percentSlot` for the left side underneath the progress bar and `actionSlot` for the right side underneath the progress bar.
-   Change: Deprecate `children` and replace it with `descriptionSlot`.

#### 4.2.0 (8 Jul 2020)

-   Add: Css Custom properties.

#### 4.1.0 (15 Jan 2020)

-   Add: New `yellow` value to `color` prop.

#### 4.0.0 (28 Oct 2018)

-   Change: remove className property

#### 3.0.4 (2 Jul 2019)

-   Fix: Remove `text` prop that was not included in render.

#### 3.0.0 (18 Jan 2019)

-   Change: Rewrite component in Typescript with Type definitions.

#### 2.0.0 (13 Feb 2018)

-   Update to font size and bottom margin.

#### 1.0.0 (30 Jan 2018)

-   🎉 Initial Release
