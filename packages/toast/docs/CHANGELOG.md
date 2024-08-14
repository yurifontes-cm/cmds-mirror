#### 16.0.0 (14 Aug 2024)
* Change: connect box shadow to `--cmds-g-shadow-level-notification`.

#### 15.0.0 (5 Aug 2024)
* Change: `--cmds-interface-toast-background-color` to `--cmds-g-color-background-popup`.
* Change: `--cmds-interface-toast-border-color` to `--cmds-g-color-border-primary`.

#### 14.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 13.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 13.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 12.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 11.1.1 (18 Aug 2023)
* Fix: Make Toast `appearance` property optional and Toaster `position` optional.

#### 11.1.0 (14 Jul 2023)
* Add: Assign global custom property `--cmds-g-color-text-primary` to heading and content text of Toast.
* Add: CSS custom properties for global theming/customisation.
* Update: `css-internal` package.

#### 11.0.1 (16 Jun 2023)
* Change: PureComponent to Function Component.

#### 11.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 10.0.0 (19 Aug 2022)
* Change: Replace close icon with IconButton.

#### 9.3.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 9.2.1 (19 Aug 2020)
* Fix: Move Dependencies with CSS into peer dependencies.

#### 9.2.0 (8 Jul 2020)
* Add: Css Custom properties.

#### 7.1.0 (9 Jun 2020)

-   Add: `heading` prop as an optional to display the heading.

#### 7.0.0 (20 Apr 2020)

-   Change: Introduce a better way to manage consistency between our close buttons. This now brings in a dependency which will need its css brought to any app using it. (we'll need to import `@cmds/close-button/dist/component.css`)

#### 6.0.3 (13 Apr 2020)

-   Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 6.0.2 (26 Feb 2020)

-   Fix: Add `z-index` value to Toaster.

#### 6.0.1 (28 Nov 2019)

-   Fix: Use `position: fixed` to allow fixed position of Toaster while scrolling.

#### 6.0.0 (26 Nov 2019)

-   Change: Update visual appearance of component.
-   Change: Update `appearance` values to be more consistent with other components.
-   Add: Subtle fade in animation.
-   Add: `Toaster` wrapper component to position Toast or multiple Toasts and handle spacing.

#### 5.0.0 (19 Nov 2019)

-   Change: make id mandatory to generate qa hook

#### 4.0.0 (28 Oct 2019)

-   Change: Remove className property

#### 3.0.0 (18 Jan 2019)

-   Change: Rewrite component in Typescript with Type definitions.

#### 2.0.0 (27 Nov 2018)

-   Change: Rename `toggleActive` to `onClose`.

#### 1.0.0 (14 May 2018)

-   🎉 Initial Release
