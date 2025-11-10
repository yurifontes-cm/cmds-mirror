#### 6.1.0 (11 Nov 2025)
* Add: `type` prop to `SimpleDrinksMenu` to control interaction behavior - 'default' (modal with overlay) or 'persistent' (non-modal, allows page interaction outside the panel).
* Add: 'half' size option to `SimpleDrinksMenu` that sets panel width to 50vw with a minimum width of toRem(480).


#### 6.0.1 (2 Sep 2025)
* Fix: panel is set to `opacity: 0` when off screen.

#### 6.0.0 (14 Aug 2024)
* Change: `SimpleDrinksMenu` box-shadow now points to `--cmds-g-shadow-level-overlay`.
* Remove: `TooltipPopover` from Close button.
* Change: `DrinksMenu` box-shadow now points to `--cmds-g-shadow-level-overlay`.
* Change: `DrinksMenu` overlay now points to `--cmds-g-color-background-overlay` for better consistency.

#### 5.0.0 (12 Aug 2024)
* Change: `$cmds-simple-drinks-menu-panel-header-border-color` to `--cmds-g-color-border-secondary`.
* Remove: Unused properties.

#### 4.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 3.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 3.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 2.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 1.4.0 (7 Sep 2023)
* Add: open up `--cmds-interface-simple-drinks-menu-panel-scrollable-height` custom property to allow flexibility over the height of the scrollable region.

#### 1.3.1 (31 Aug 2023)
* Change: update CMDS dependencies.

#### 1.3.0 (25 Aug 2023)
* Add: qa hooks for simple drinks menu, and simple drinks menu state hook for open.

#### 1.2.0 (2 Aug 2023)
* Add: `<SimpleDrinksMenu />` component for a simpler interface to cater to most use cases for `<DrinksMenu />`.
* Remove: `<Tooltip />` that explains what a close button does.

#### 1.1.0 (31 Jul 2023)
* Add: `size` now allows the drinks menu to take over a wider amount of screen size.
* Add: custom property `--cmds-interface-drinks-menu-panel-width`
* Change: type for heading from `string` to `React.ReactNode`.

#### 1.0.4 (4 Jan 2023)
* Fix: Positioning of infotip for close button.
* Fix: Width of infotip for second panel option.

#### 1.0.1 (26 Sep 2022)
* Remove: `version` property.
* Fix: Adjust positioning of Close button infotip.

#### 0.6.0 (9 Aug 2022)
* Change: Replace buttons to use CMDS IconButton.

#### 0.5.0 (12 Jul 2022)
* Add: Focus ring to close button and control buttons.
* Add: Custom properties to adjust infotip width and position.

#### 0.4.0 (4 Mar 2022)
* Fix: Double focus on close button.
* Add: `infotipText` value to `DrinksMenuPanel` actions object.

#### 0.3.0 (20 May 2021)

-   Add: tooltip for the close button.

#### 0.2.0 (5 May 2021)

-   Add: `isOpenOnLoad` to allow you to trigger the DrinksMenu upon it mounting in the dom.

#### 0.1.0 (20 Apr 2021)

-   Add: `version` prop to manage visual breaking changes.

#### 0.0.15 (25 Jan 2021)

-   Fix: Ensure buttons have aria-labels in the `DrinksMenuPanel`.

#### 0.0.14 (25 Jan 2021)

-   Fix: Update dependency to @cm-utils/dom-focus.

#### 0.0.12 (24 Nov 2020)

-   Fix: Add explicit font size to inner part of panel.
-   Change: Restructure classes to bring modifiers to top level.

#### 0.0.11 (24 Nov 2020)

-   Fix: collapse `form` element font size in firefox to prevent mystery space appearing.

#### 0.0.10 (24 Nov 2020)

-   Change: make the panel's contents `overflow: auto` instead of `overflow: scroll`

#### 0.0.8 (23 Nov 2020)

-   Add: ability to call the panel using context.

#### 0.0.6 (20 Nov 2020)

-   Fix: Fix tabIndex changes on anchors in primary panel to improve focus trap.

#### 0.0.5 (20 Nov 2020)

-   Add: Focus trap for secondary panels.

#### 0.0.4 (20 Nov 2020)

-   Add: Explicit transparent `outline-color` for panel button focus state for browser consistency.

#### 0.0.3 (20 Nov 2020)

-   Change: make it so the `DrinksMenuPanel` will focus trap.

#### 0.0.2 (20 Nov 2020)

-   Change: make it so the trigger button is refocused when pressing escape to close the panel, or if the x button is clicked but not if the overlay is clicked.

#### 0.0.1 (19 Nov 2020)

-   🧪 Experimental release.
