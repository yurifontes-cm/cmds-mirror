#### 8.0.0 (13 Aug 2024)
* Change: update box-shadow to use `--cmds-g-shadow-level-popup`.

#### 7.0.0 (12 Aug 2024)
* Change: themeable properties in `ActionBar` to point to global custom properties:

`--cmds-interface-action-bar-background-color` replaced with `--cmds-g-color-background-popup`.
`--cmds-interface-action-bar-border-color` replaced with `--cmds-g-color-border-secondary`.
`--cmds-interface-action-bar-text-color` replaced with `--cmds-g-color-text-primary`.
`--cmds-interface-action-bar-button-text-color` replaced with `--cmds-g-color-text-primary`.
`--cmds-interface-action-bar-button-hover-background-color` replaced with `--cmds-g-color-hover`.
`--cmds-interface-action-bar-button-focus-color` replaced with  `--cmds-g-color-focus`.
`--cmds-interface-action-bar-button-active-background-color` replaced with `--cmds-g-color-menu-active`.
`--cmds-interface-action-bar-button-selected-background-color` replaced with `--cmds-g-color-hover`.
`--cmds-interface-action-bar-button-selected-hover-background-color` replaced with `--cmds-g-color-hover`.
`--cmds-interface-action-bar-description-button-text-color` replaced with `--cmds-g-color-text-primary`.

#### 6.1.0 (11 Jul 2024)
* Add: CSS custom properties for global theming/customisation.

#### 6.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 5.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 5.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 4.0.0 (12 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 3.1.0 (2 Dec 2022)
* Update: Action bar responsive triggers earlier when there are 4 or more action bar buttons

#### 3.0.0 (18 Nov 2022)
* Update: make ActionBar more responsive
* Update: `icon` to required property in `ActionBarButton`

#### 2.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 1.4.3 (24 Feb 2022)
* Fix: Add `display: block` to `svg` elements inside of `ActionBarButton` to remove unwanted whitespace.

#### 1.4.2 (24 Feb 2022)
* Fix: Apply more generic margin to action slot items.
* Fix: Make `text` property ReactNode.
* Fix: Remove redundant cursor CSS on disabled button.
* Fix: Add `qaOverride` prop for QA hook.

#### 1.4.1 (23 Feb 2022)
* Fix: Make `onClick` optional.
* Fix: Remove built-in padding between action items.

#### 1.4.0 (11 Feb 2022)
* Add: Improved focus states to `ActionBarButton`.

#### 1.3.8 (17 Jan 2022)
* Fix: Remove unnecessary icon import from `ActionBarButton`.

#### 1.3.1 (16 Jun 2021)
* Fix: key warning when using `ActionBar`.

#### 1.3.0 (20 Apr 2021)
* Add: `version` to manage visual breaking changes.

#### 1.2.0 (3 Nov 2020)

* Add: `id`, `className` and `onKeyDown` to facilitate `ActionBarButton`’s use as an Inline dialog button slot.

#### 1.1.0 (3 Nov 2020)

* Add: Hover, focus, active and disabled states.

#### 1.0.1 (15 Oct 2020)

-   Update the short description

#### 1.0.0 (15 Oct 2020)

-   🎉 Initial Release
