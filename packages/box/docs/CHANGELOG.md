#### 12.1.0 (27 Nov 2024)
* Add: New properties to custom property interface to customise the height and width of the box: 
    - `--cmds-interface-box-height` (default `auto`)
    - `--cmds-interface-box-width` (default `auto`)

#### 12.0.0 (30 Sep 2024)
* Change: rename `appearance` `light` to `default` and `dark` to `tinted` to make theming clearer.

#### 11.1.1 (13 Aug 2024)
* Fix: `--cmds-interface-box-enclosed-border` attached to both enclosed box types.

#### 11.1.0 (13 Aug 2024)
* Add: `--cmds-interface-box-enclosed-border` and attach box-shadow to `--cmds-g-shadow-level-panel`.

#### 11.0.0 (12 Aug 2024)
* Change: `--cmds-interface-box-border-color` to point to `--cmds-g-color-border-primary`.
* Change: `--cmds-interface-box-background-color` to point to `--cmds-g-color-background-panel` in `light` appearance, and `--cmds-g-color-background-panel-tinted` in `dark` appearance. There will be a an update to the appearance property naming in a future update.

#### 10.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 9.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 9.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 8.1.0 (11 Dec 2023)
* Add: New property `type` with new `enclosed` value for use in areas with dark backgrounds or inside of already bordered areas.

#### 8.0.0 (12 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 7.0.1 (16 Jun 2023)
* Change: from PureComponent to Function component.

#### 7.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 6.0.0 (19 Aug 2022)
* Add: Required `id` property to pass to IconButton.

#### 5.0.0 (19 Aug 2022)
* Change: Replace close icon with IconButton.
* Remove: Deprecate `--cmds-interface-box-close-icon-dimensions`, `--cmds-interface-box-close-icon-spacing-horizontal`, and `--cmds-interface-box-close-icon-spacing-vertical` as IconButton has been introduced to enforce consistency.

#### 4.4.0 (9 Nov 2021)
* Add: New properties to custom property interface to customise positioning and size of close icon:
    - `--cmds-interface-box-close-icon-dimensions`
    - `--cmds-interface-box-close-icon-spacing-horizontal`
    - `--cmds-interface-box-close-icon-spacing-vertical`

#### 4.3.0 (1 Nov 2021)
* Add: Custom property interface. Following the pattern `--cmds-interface-box-<property>` this is intended for use in media queries where we need to override a size at a specific screen size. The available properties are:
    - `--cmds-interface-box-border-radius` (complete value with units)
    - `--cmds-interface-box-border-color` (color only, can be transparent)
    - `--cmds-interface-box-background-color` (color only)
    - `--cmds-interface-box-box-shadow` (commplete value with size and color)
    - `--cmds-interface-box-spacing-none` (intended to override the default)
    - `--cmds-interface-box-spacing-tiny` (intended to override the default)
    - `--cmds-interface-box-spacing-small` (intended to override the default)
    - `--cmds-interface-box-spacing-regular` (intended to override the default)
    - `--cmds-interface-box-spacing-medium` (intended to override the default)
    - `--cmds-interface-box-spacing-large` (intended to override the default)
    - `--cmds-interface-box-spacing-x-large` (intended to override the default)
    - `--cmds-interface-box-spacing-xx-large` (intended to override the default)

#### 4.2.1 (29 Oct 2021)
* Fix: CSS bug in inside spacing `xx-large` size.

#### 4.2.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 4.1.2 (19 Oct 2020)
* Fix: Remove unused `toggleActive` from types.

#### 4.1.1 (19 Aug 2020)
* Fix: Move Dependencies with CSS into peer dependencies.

#### 4.1.0 (8 Jul 2020)
* Add: CSS Custom properties

#### 4.0.0 (20 Apr 2020)
* Change: Introduce a better way to manage consistency between our close buttons. This now brings in a dependency which will need its css brought to any app using it. (we'll need to import `@cmds/close-button/dist/component.css`)

#### 3.2.0 (10 Mar 2020)
* Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 3.1.0 (24 Feb 2020)
* Add: Spacing properties (`spacing`, `topSpacing`, `rightSpacing`, `bottomSpacing`, `leftSpacing`) to apply spacing to inside of Box.

#### 3.0.0 (28 Oct 2019)

* Change: Remove className from box

#### 2.1.1 (18 Sep 2019)

* Fix: Add hover state to close button.

#### 2.1.0 (16 Sep 2019)

* Add: `onClose` functionality to component.

#### 2.0.0 (18 Jan 2019)

* Change: Rewrite component in Typescript with Type definitions.

#### 1.0.0

* 🎉 Initial Release
