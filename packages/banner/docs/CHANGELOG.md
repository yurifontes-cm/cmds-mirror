#### 19.2.0 (13 Aug 2024)
* Add: `--cmds-interface-banner-enclosed-border`,

#### 19.1.0 (9 Jul 2024)
* Update: Open component up to global theming with custom props.

#### 19.0.0 (14 Feb 2024)
* Change: Make container query opt-in via `cmds-contain-banner`.

#### 18.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 17.0.1 (17 Jan 2024)
* Fix: Make Buttons inherit text colour from banner in `enclosed` type when using `onClick`.
* Fix: Make inner focus ring for links match banner background for `enclosed` type.

#### 17.0.0 (18 Dec 2023)
* Change: Make links in `enclosed` Banner type inherit their colour from the parent.
* Change: Apply container query to centre Banner’s contents when the container is less than 300px width.

#### 16.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 16.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 15.1.0 (8 Dec 2023)
* Add: `enclosed` banner type for situations where the `<Banner>` needs to live in smaller spaces, within boxes, or dialogs.

#### 15.0.1 (17 Oct 2023)
* Fix: Add explicit `default` value to `type` and set as default.

#### 15.0.0 (12 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 14.1.3 (8 Sep 2023)
* Fix: update references for better tree-shaking.

#### 14.1.2 (22 Jun 2023)
* Fix: The close button on the banner only appears if you set `onClose`.

#### 14.1.1 (16 Jun 2023)
* Change: convert banner to function component.

#### 14.1.0 (10 Jan 2023)
* Change: Improve screen reader experience by only using `role="alert"` on `error` appearance.

#### 14.0.0 (18 Oct 2022)
* Change: incorrect `qa-hook` class. This now follows the convention `qa-banner-${id}`

#### 13.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 12.0.0 (19 Aug 2022)
* Change: Replace close icon with IconButton.
* Remove: Deprecate `--cmds-interface-banner-close-icon-dimensions` as IconButton has been introduced to enforce consistency.
* Remove: Smarts around close button sizing.

#### 11.3.0 (6 Dec 2021)
* Add: Custom property for heading `margin-top`: `--cmds-interface-banner-heading-margin-top`. Move the margin-top from the `.cmds-banner__content` to the `.cmds-banner__heading` since it was relevant to the heading, not the content and provides more flexibility if the header is not present.

#### 11.2.0 (1 Nov 2021)
* Add: Custom property interface. Following the pattern `--cmds-interface-banner-<property>` this is intended for use in media queries where we need to override a size at a specific screen size. Some spacing and border width is determined by the values you set. The available properties are:
    - `--cmds-interface-banner-spacing-vertical` (top and bottom spacing)
    - `--cmds-interface-banner-spacing-horizontal` (left and right spacing)
    - `--cmds-interface-banner-heading-font-size` (font size of heading only)
    - `--cmds-interface-banner-heading-line-height` (line height of heading only)
    - `--cmds-interface-banner-font-size` (font size of text content as a whole)
    - `--cmds-interface-banner-line-height` (line height of text content as a whole)
    - `--cmds-interface-banner-icon-dimensions` (width and height of icon)
    - `--cmds-interface-banner-close-icon-dimensions` (width and height of icon in close button)

#### 11.1.1 (16 Jun 2021)
* Fix: issue where incorrect props were passed to the icon causing noisy warnings.

#### 11.1.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 11.0.0 (19 Oct 2020)
* Change: Remove `toggleActive` as it has now been replaced with `onClose.`

#### 10.2.1 (19 Aug 2020)
- Fix: Move Dependencies with CSS into peer dependencies.

#### 10.2.0 (08 Jul 2020)
- Add: CSS Custom properties published with this release

#### 10.1.0 (04 Jun 2020)

-   Add: `type` prop to make different banner styles (at the moment, simple only).

#### 10.0.0 (20 Apr 2020)

-   Change: Introduce a better way to manage consistency between our close buttons. This now brings in a dependency which will need its css brought to any app using it. (we'll need to import `@cmds/close-button/dist/component.css`)

#### 9.1.0 (07 Apr 2020)

-   Add: `hasIcon` prop to show/hide the icon.
-   (Seems this update was missing on 10 Mar 2020) Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 9.0.0 (18 Nov 2019)

-   Change: Remove `className` from code.
-   Add: Defensive styling for heading margin.

#### 8.0.0 (29 Oct 2019)

-   Change: remove className Prop

#### 7.1.0 (2 Oct 2019)

-   Add: Optional `id` prop.

#### 7.0.17 (18 Sep 2019)

-   Fix: Use CMDS icon for close button.

#### 7.0.6 (20 Jun 2019)

-   Change: Move grid structure to Banner’s own CSS.

#### 7.0.5 (19 Mar 2019)

-   Change: make banner content apply break-word to better handle email addresses.

#### 7.0.0 (18 Jan 2019)

-   Change: Rewrite component in Typescript with Type definitions.

#### 6.0.2 (29 Nov 2018)

-   Add `toggleActive` back to provide backward compatibility until next major version.

#### 6.0.1 (27 Nov 2018)

-   Change `onClose` prop to not be required.

#### 6.0.0 (26 Nov 2018)

-   Rename `toggleActive` to `onClose`.

#### 5.0.2

-   Fix the icon size having min-width so it will always have a proper size.

#### 5.0.0

-   Update the markup to make it eaiser for engineers to implement.

#### 4.0.0

-   Add Caution banner
-   Update Success, Info and Error banners

#### 3.0.0

-   Banner spacing to match the case it originated from (Journeys)

#### 2.0.0

-   Change the way the appearance prop works for Banner, instead of a boolean this now accepts a string.

#### 1.1.0 (1 Mar 2018)

-   Add `error` appearance styles to component.

#### 1.0.0 (12 Feb 2018)

-   Update to padding styles.

#### 0.2.1 (23 Jan 2018)

-   Add snapshot test.

#### 0.2.0 (22 Jan 2018)

-   🎉 Initial Release
