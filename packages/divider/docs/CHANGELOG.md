#### 7.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 6.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 6.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 5.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 4.1.0 (2 Aug 2023)
* Add: `--cmds-interface-divider-color` custom property to allow changing divider colour.

#### 4.0.1 (16 Jun 2023)
* Change: from PureComponent to Function Component

#### 4.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 3.4.4 (19 Jan 2022)
* Fix: Custom property for `--cmds-interface-divider-spacing-base` was named as `--cmds-interface-divider-spacing-regular` causing that divider spacing level to not apply any spacing. 

### 3.4.1-3.4.3
* No op

#### 3.4.0 (10 Nov 2021)
* Add: Custom property interface. Following the pattern `--cmds-interface-divider-<property>` this is intended for use in media queries where we need to override a size at a specific screen size. The available properties are:
    - `--cmds-interface-divider-spacing-tiny` (intended to override the default)
    - `--cmds-interface-divider-spacing-small` (intended to override the default)
    - `--cmds-interface-divider-spacing-base` (intended to override the default)
    - `--cmds-interface-divider-spacing-medium` (intended to override the default)
    - `--cmds-interface-divider-spacing-large` (intended to override the default)
    - `--cmds-interface-divider-spacing-x-large` (intended to override the default)
    - `--cmds-interface-divider-spacing-xx-large` (intended to override the default)

#### 3.3.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 3.2.0 (8 Jul 2020)
* Add: Css Custom properties.

#### 3.1.0 (11 Dec 2019)
* Add: Explicit `none` value for spacing property.

#### 3.0.0 (4 Oct 2019)
* Change: Update `spacing` values.

#### 2.0.0 (18 Jan 2019)
* Change: Rewrite component in Typescript with Type definitions.

#### 1.0.0
* 🎉 Initial Release
