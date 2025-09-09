#### 16.1.0 (2 Sep 2025)
* Add: ability to add a `className` to the base `Icon` component, as this component is essentially a piece of chromeless UI that gives you set sizing, allowing className flexibility here comes at low cost.

#### 16.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 15.0.0 (23 Jan 2024)
* Remove: `StepsIcon`.

#### 14.1.0 (18 Jan 2024)
* Add: Extracted SVG icons for non-stateful icons.

#### 14.0.2 (18 Dec 2023)
* Fix: Make `isActive` property for TickIcon optional.

#### 14.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 14.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 13.1.0 (13 Dec 2023)
* Add: `colorPreset` to Icon to provide an alternative to looking up the correct colours for states and brand.

#### 13.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 12.10.1 (12 Oct 2023)
* Fix: Remove `#434d5d` declared in `CautionIcon` and `CloseCircleIcon` and change to `currentColor`

#### 12.10.0 (11 Sep 2023)
* Add: `40` to icon size.

#### 12.9.0 (8 Sep 2023)
* Add: Class for size `custom` when a non-standard size is used, this class will be applied - allowing you to set a custom property. `--cmds-interface-icon-size-custom` to overcome a firefox issue where Firefox won't allow `style` to be applied to `SVG`.

#### 12.8.0 (9 Aug 2023)
* Add: `DatabaseIcon`.
* Add: `TableIcon`.
* Add: `ThumbsUpIcon`.
* Add: `ThumbsDownIcon`.

#### 12.7.2 (18 Jun 2023)
* Change: Icon components from PureComponent to Function Components.

#### 12.7.1 (1 Mar 2023)
* Fix: Viewbox of `StarFilledIcon`.

#### 12.7.0 (1 Mar 2023)
* Add: New `StarFilledIcon`.

#### 12.6.0 (8 Dec 2022)
* Add: `isExactSize` prop to ensure all icon sizes have a min width and height and can not shrink.

#### 12.5.7 (16 Nov 2022)
* Fix: Viewbox of `FilterIcon` so it fills available space.

#### 12.5.6 (21 Apr 2022)
* Add: `LightbulbIcon`.

#### 12.5.5 (6 Apr 2022)
* Fix: Set `fill="none"` for `UserIcon`.

#### 12.5.4 (6 Apr 2022)
* Fix: Remove inline style for `FilterIcon`.

#### 12.5.3 (6 Apr 2022)
* Fix: Apply default `currentColor` for `CogIcon` color.

#### 12.5.0 (7 Dec 2021)
* Add: New `MultiStateIcon` export for icons with multiple states.

#### 12.4.0 (11 Nov 2021)
* Add: Custom property interface. Following the pattern `--cmds-interface-icon-<property>` this is intended for use in media queries where we need to override a size at a specific screen size. The available properties are:
    - `--cmds-interface-icon-size-tiny` (intended to override the default)
    - `--cmds-interface-icon-size-small` (intended to override the default)
    - `--cmds-interface-icon-size-base` (intended to override the default)
    - `--cmds-interface-icon-size-medium` (intended to override the default)
    - `--cmds-interface-icon-size-large` (intended to override the default)
    - `--cmds-interface-icon-size-x-large` (intended to override the default)

#### 12.3.0 (10 Nov 2021)
- Update: Make `size` open to a custom value as well as keeping existing pre-set sizes.

#### 12.2.1 (5 Nov 2021)
- Fix: `isInlineBlock` is now correctly passed to the base icon props so all Icons now have access to it.

#### 12.2.0 (5 Nov 2021)
- Add: `CMLogoIcon`

#### 12.1.0 (4 Nov 2021)
- Add: `ArrowRightCircleIcon`
- Add: `ClockIcon`
- Add: `EmailIcon`
- Add: `GlobeIcon`
- Add: `HomeIcon`
- Add: `LineTickIcon`
- Add: `LoaderIcon`
- Add: `FileTextIcon`
- Add: `MobileIcon`
- Add: `RotateIcon`
- Add: `SegmentIcon`
- Add: `SendIcon`
- Add: `VisibleIcon`
- Add: `WarningIcon`

#### 12.0.0 (22 Sep 2021)
- Update: SVG to block element.
- Add: New prop, `isInlineBlock`, to make the SVG back to inline element.

#### 11.1.0 (2 Sep 2021)
-  Add: New icon, `FilterIcon`.

#### 11.0.0 (5 Jul 2021)
* Update: Visual appearance of `InfoIcon`.

#### 10.0.2 (16 Jun 2021)
* Fix: `StarIcon` passing props to Icon that weren't SVG safe.

#### 10.0.1 (23 Apr 2021)
* Fix: Update `BackIcon`, `CalendarIcon`, `CloseDropdownIcon`, `CopyIcon`, `DeleteIcon`, `EditIcon`, `ExternalLinkIcon`, `HideIcon`, `OpenDropdownIcon`, `PreviewIcon`, `SearchIcon`, `TagIcon`, `ThumbnailIcon`, `UserCheckIcon` and `UserCrossIcon` to allow `color` prop without filling internal SVG.
* Fix: Update `AddIcon`, `CloseIcon`, `CogIcon`, `ListIcon`, `OverflowIcon`, and `TickIcon` to allow `color` prop.

#### 10.0.0 (23 Feb 2021)
* Change: Set `TickIcon` to be `isActive={true}` by default.
* Change: Make `isActive` for `TickIcon` optional.

#### 9.4.0 (22 Feb 2021)

-  Add: New icon, `CogIcon`.

#### 9.3.0 (01 Jan 2021)

-   Add: New icon, `UserIcon`.

#### 9.2.0 (10 Nov 2020)

-   Fix: remove SVG element inside SVG element

#### 9.1.0 (4 Nov 2020)

-   Add: Icon size `20` to cater for Campaigns.
-   Fix: make SVG properties camelCase to reduce noisy warnings.

#### 9.0.0 (22 Oct 2020)

-   Update: Visual appearance of `AddIcon`.
-   Update: Visual appearance of `CloseIcon`.
-   Update: Visual appearance of `ListIcon`.
-   Update: Visual appearance of `OverflowIcon`.
-   Update: Visual appearance of `SearchIcon`.
-   Update: Visual appearance of `ThumbnailIcon`.

#### 8.6.0 (22 Oct 2020)

-   Add: New icon, `CalendarIcon`.

#### 8.5.0 (19 Oct 2020)

-   Add: New icon, `UserCheckIcon`.
-   Add: New icon, `UserCrossIcon`.

#### 8.4.1 (24 Sep 2020)

-   Fix: SVG syntax to camelCase.

#### 8.4.0 (18 Aug 2020)

-   Add: New icon, `ExternalLinkIcon`.

#### 8.3.0 (12 Aug 2020)

-   Add: New icon, `BackIcon`. Will eventually replace left direction for `HorizontalArrowIcon`.
-   Add: New icon, `CloseDropdownIcon`.
-   Add: New icon, `OpenDropdownIcon`.
-   Add: New icon, `CopyIcon`.
-   Add: New icon, `DeleteIcon`.
-   Add: New icon, `EditIcon`.
-   Add: New icon, `HideIcon`.
-   Add: New icon, `PreviewIcon`.
-   Add: New icon, `TagIcon`.

#### 8.2.0 (8 Jul 2020)

-   Add: Css Custom properties.

#### 8.1.2 (07 Apr 2020)

-   Fix: Add the styles for left direction for `HorizontalArrowIcon`.

#### 8.1.1 (17 Feb 2020)

-   Fix: Apply more defensive styling to `TickIcon`.
-   Fix: Remove unused CSS.

#### 8.1.0 (13 Feb 2020)

-   Add: `isActive` property to `StarIcon`.

#### 8.0.0 (30 Dec 2019)

-   Change: Add non-numeric size props `tiny`, `small`, `base`, `medium`, `x-large` to correspond with existing spacing values.
-   Change: Remove size value `28`.

#### 7.2.1 (6 Dec 2019)

-   Fix: Update CSS class for `HorizontalArrowIcon`.

#### 7.2.0 (6 Dec 2019)

-   Add: Add new icon, `HorizontalArrowIcon`, with `direction` prop (`left` is default; can also be specified as `right`).

#### 7.1.1 (25 Nov 2019)

-   Update: Update the green color for `StepsIcon`.

#### 7.1.0 (20 Nov 2019)

-   Add: Add new icon, `StepsIcon`.

#### 7.1.0 (20 Nov 2019)

-   Add: Add new icon, `StepsIcon`.

#### 7.0.0 (4 Nov 2019)

-   Change: Update viewbox of `SearchIcon`.

#### 6.0.0 (28 Oct 2019)

-   Change: Remove className property

#### 5.3.0 (25 Oct 2019)

-   Add: `ListIcon`.
-   Add: `ThumbnailIcon`.

#### 5.2.0 (23 Oct 2019)

-   Add: `StarIcon`.

#### 5.1.0 (21 Oct 2019)

-   Add: `OverflowIcon`.

#### 5.0.0 (18 Jan 2019)

-   Change: Rewrite component in Typescript with Type definitions.

#### 4.1.2 (14 Dec 2018)

-   Fix: SVG intercepts tab focus.

#### 4.0.0

-   Added CautionIcon
-   Added InfoIcon
-   Updated CloseCircleIcon

#### 3.1.0

-   Added download icon

#### 1.2.0

-   Icon now have base Icon component which is available to use

#### 1.0.3

-   🎉 Initial Release
