#### 27.2.0 (12 Feb 2026)
* Change: Change the opacity on a favourite icon if it's disabled (conditional upon `isFavouriteDisabled` prop). This gives the favourite icon more of a clear disabled look.

#### 27.1.0 (10 Feb 2026)
* Add: `isFavouriteDisabled` prop on the table row component (Tr) to disable toggling favourites, but still appear visually as a favourite.

#### 27.0.0 (14 Aug 2024)
* Change: update dev dependencies in Table, defensive major update.

#### 26.0.0 (5 Aug 2024)
* Change: `--cmds-g-color-text-secondary-medium` to `--cmds-g-color-text-secondary`.
* Change: `--cmds-g-color-border-primary-light` to `--cmds-g-color-border-secondary`.
* Change: `--cmds-interface-tr-highlighted-background-color` to `--cmds-g-color-highlight`.

#### 25.1.0 (10 Jul 2024)
* Update: Use global custom prop `--cmds-g-color-link` for link colour on hover.
* Add: New custom prop `--cmds-interface-tr-active-background-color` for access to active row background colour.

#### 25.0.2 (7 Feb 2024)
* Fix: Correct `id` for favourite input in Tr to match label in `htmlFor`.

#### 25.0.1 (31 Jan 2024)
* Update: Fallback colour for table header text to `#64748d`.

#### 25.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 24.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 24.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 23.1.0 (13 Dec 2023)
* Add: `hasBorderBottom` prop to apply bottom border and spacing to TableHeader. This will match the appearance of the sticky header.

#### 23.0.0 (17 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 22.0.0 (12 Oct 2023)
* Change: Default color of favourite row hover from `#434d5d` to `#2a2941`.

#### 21.0.1 (23 Aug 2023)
* Fix: Set table header colour to be supplementary text colour instead of primary text colour.

#### 21.0.0 (4 Aug 2023)
* Update: `OverflowMenu` package.
* Add: CSS custom properties for global theming/customisation.
* Change: Replace local custom properties with global custom properties for checkbox control styling.
* Change: Explicitly hide the custom actions when the row is in a selected state.
* Fix: Bug in border of actions menu cell that caused the bottom border to be hidden when a row is selected.
* Change: Rename classes to use UK/Australian spelling for “favourite”. There are no changes to `id`s.
* Change: Rename `onFavorite` property to `onFavourite`.
* Change: Rename `isFavorited` property to `isFavourited`.

#### 20.1.1 (26 Jul 2023)
* Fix: Pass `isLinkNewWindow` to overflow menu in `Tr`.

#### 20.1.0 (26 Jul 2023)
* Add: `isLinkNewWindow` to `RowActionsData` types.

#### 20.0.0 (19 Apr 2023)
* Change: Show checkboxes at all times in selectable tables, and integrate checkboxes into the table layout.
* Change: Remove padding to left and right of table so that items are flush with the edges; also changes positioning of `customRowActionSlot`.
* Change: Right align actions menu in `Tr`.
* Change: Apply fixed width to actions menu in `Tr`.
* Remove: `isSelectable` property from `Tr`; supplying `onSelect` alone will determine whether a row is selectable.
* Remove: `isFavoriteEnabled` property from `Tr`; supplying `onFavorite` alone will determine whether a row is able to be favorited/starred.
* Add: New `TableHeader` component to create a table header, apply “Select all” functionality, and automatically apply table header for actions menu.
* Remove: `hasStickyHeaderCover` property from `Table`. It is no longer needed as checkboxes are visible in the table at all times.
* Remove: `isMenuVisible` property from `Tr`.
* Remove: `hasSubtleLink` property from `Td`.
* Fix: Vertical alignment of checkbox in selectable table.
* Remove: `isSelectableVisible` property as checkboxes are always visible.

#### 19.0.0 (8 Feb 2023)
* Change: star filled color to blue.
* Change: hover state inline with button icon none (outline goes from grey to dark).
* Change: size of star wrapper to 20px.
* Add: focus state in line with our global focus ring.
* Remove: multi state icon and added star filled icon.

#### 18.0.0 (16 Dec 2022)
* Change: Externalise `@solar/react-checkbox` dependency.

#### 17.1.0 (19 Dec 2022)
* Change: Improve responsiveness of selectable tables.

#### 17.0.2 (13 Dec 2022)
* Fix: Update `@solar/react-checkbox` version.

#### 17.0.1 (7 Dec 2022)
* Change: Replace checkbox in selectable table rows with `@solar/react-checkbox`.

#### 16.0.2 (16 Nov 2022)
* Fix: Exclude elements passed into `customRowActionSlot` from inheriting link hover appearance.
* Fix: Make alignment props for Th and Td optional.

#### 16.0.0 (7 Oct 2022)
* Change: remove Choice internally and replace with Checkbox. This is a breaking change because the monolith might not yet have Checkbox.

#### 15.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 14.0.0 (10 Feb 2022)
* Change: Move sticky header functionality to be based on `tr` element instead of `th`. This approach is now possible thanks to a June 2021 [Google Chrome update](https://developer.chrome.com/blog/tablesng/) that included a number of bug fixes.
* Change: Move `stickyOffset` property from `Th` to `Table`. [See migration guide](https://git.campmon.com/CMDS/cmds/wiki/CMDS-Table-upgrade-guide).
* Change: Update components and child components to be function components.
* Change: Replace `Icon` with `MultiStateIcon` for favoritable row.

#### 13.2.0 (5 Jul 2021)
* Add: Functionality for sticky header to all table appearances.
* Add: Functionality for `Th cellspacing="none` to all table appearances.
* Fix: Export for `RowActionsData` types.

#### 13.1.4 (19 May 2021)

-   Fix: Fix the publishing issue.

#### 13.1.3 (19 May 2021)

-   Unknown: skipped.

#### 13.1.2 (19 May 2021)

-   Fix: Restore isDestructiveAction styles on OverflowMenu

#### 13.1.1 (17 May 2021)

-   Add: Export interface `RowActionsData` in `Tr` component.

#### 13.1.0 (20 Apr 2021)

-   Add: `version` prop to manage visual breaking changes.

#### 13.0.0 (29 Mar 2021)

-   Change: Default Table appearance to be `data-table`. Use `appearance="none"` for any tables that previously had no appearance declared.

#### 12.5.0 (11 Jan 2021)

-   Add: `hasStickyHeaderCover` to allow the ability to remove the cover that conceals checkboxes from selectable table rows.

#### 12.4.0 (15 Dec 2020)

-   Add: Surface `className` to table cells in `Tr` component.

#### 12.3.1 (10 Dec 2020)

-   Fix: Increase the area of the before pseudo element so that the focused checkbox will be completely hidden under the sticky `th`.

#### 12.3.0 (19 Nov 2020)

-   Add: ability for `cellSpacing` to be interoperable with `isSticky`.

#### 12.2.1 (10 Nov 2020)

-   Fix: error where it wouldn't allow you to put a key on the `Tr` component.

#### 12.2.0 (11 Nov 2020)

-   Add: Ability to add divider below items in actions by using `hasDivider` in the `actions` object.

#### 12.1.1 (27 Oct 2020)

-   Fix: Update table row highlight background color to use css-internal token.

#### 12.1.0 (7 Oct 2020)

-   Add: `isFlexible` to table and `minWidth` to Th elements in order to make it easier to wrap the table in `overflow-x: auto`.

#### 12.0.0 (23 Sep 2020)

-   Change: Deprecate support for IE11. In IE11, expect that checkboxes in selectable rows are functional, but always visible, and may not be visually aligned.
-   Change: Deprecate `compact` density, as `x-compact` should be used in its place.
-   Change: Update all checkboxes in selectable table rows to match the checkboxes used in `x-compact` density.
-   Change: Reduce left spacing of first cell of `data-table` appearance from 24px to 16px.
-   Fix: Update border color of sticky table header to match border color of table row.

#### 11.0.3 (22 Sep 2020)

-   Fix: Increase area of checkbox input for selectable table row in `x-compact` density.

#### 11.0.2 (22 Sep 2020)

-   Fix: Types on Tr now no longer join with React HTML Props Tr, but instead expose key directly.

#### 11.0.1 (17 Sep 2020)

-   Fix: Update border color of table row (missing from previous publish).

#### 11.0.0 (16 Sep 2020)

-   Change: Update border color of table row.
-   Add: `isHighlighted` prop for highlighting a table row when it is in a transitioning state.

#### 10.2.5 (11 Sep 2020)

-   Fix: Add padding to left of first Th in `data-table` appearance.
-   Fix: Reduce specificity of default left padding between cells.
-   Fix: Remove padding between Th (except for first child) when Table `cellSpacing="none"`.

#### 10.2.4 (9 Sep 2020)

-   Fix: Apply left spacing to first cell of `data-table` appearance when rows are not selectable.

#### 10.2.3 (13 Aug 2020)

-   Fix: Issue were you couldn't put a `key` on the `Tr` component. The `Tr` component now accepts anything the Tr Element accepts.

#### 10.2.2 (28 Jul 2020)

-   Fix: Overflow menu bumping the row height when `isMenuVisible` is set to true and the row doesn't have much content.

#### 10.2.1 (24 Jul 2020)

-   Fix: Checkbox size and sticky size in x-compact mode.

#### 10.2.0 (8 Jul 2020)

-   Add: Css Custom properties.

#### 10.1.0 (24 Jun 2020)

-   Add: Provides a new property `customRowActionSlot` that allows a space to provide extra custom actions to the Tr component in the CMDS Table. This is an absolutely positioned element anchored to the overflow-menu's cell, and will only appear on hover and focus-within. This prop requires you to have actions to render.

#### 10.0.2 (17 Jun 2020)

-   Fix: add height to td if there presents overflowmenu

#### 10.0.1 (17 Jun 2020)

-   Bumped

#### 10.0.0 (18 May 2020)

-   Add: `isMenuVisible` prop
-   Remove: the ability to use `isSticky` on a standard table with no appearance

#### 9.2.3 (8 May 2020)

-   Fix: Padding bug in sticky header that was accidentally introduced in 9.2.1.

#### 9.2.2 (7 May 2020)

-   Fix: CSS specificity to combat inheritance issue for table row checkbox.
-   Fix: Remove box shadow override for table row checkbox to allow inheritance of focus state from peer dependency.

#### 9.2.1 (1 May 2020)

-   Fix: Typo in padding variable.

#### 9.2.0 (24 Apr 2020)

-   Add: Apply compact density to selectable and favoritable table types.

#### 9.1.0 (22 Apr 2020)

-   Add: `isDisabled` property to allow a row to be disabled.
-   Fix: Hide checkbox when `isSelectableVisible` is false.

#### 9.0.11 (20 Apr 2020)

-   Fix: Decrease sticky header left padding area to be flush with checkbox size.

#### 9.0.9 (14 Apr 2020)

-   Fix: Reduce sticky header `z-index` level so that action menu will always sit on top.

#### 9.0.7 (3 Apr 2020)

-   Fix: Remove sticky header support for Edge 18 browsers and older.

#### 9.0.6 (31 Mar 2020)

-   Fix: Vertically align text in sticky header table header cell.

#### 9.0.5 (31 Mar 2020)

-   Fix: Conceal checkboxes to the left of the sticky header when a table row is selectable.

#### 9.0.4 (26 Mar 2020)

-   Fix: Specificity issue with checkbox opacity.

#### 9.0.3 (26 Mar 2020)

-   Fix: Issue with selectable table styling which targeted Choice components regardless of where they were in the table.

#### 9.0.2 (26 Mar 2020)

-   Fix: Remove unnecessary CSS that caused a cell spacing bug.

#### 9.0.1 (25 Mar 2020)

-   Fix: Change `isSticky` prop to not be required.

#### 9.0.0 (20 Mar 2020)

-   Add: `isSticky` prop to Table to allow table header to remain sticky when scrolling.
-   Add: `stickyOffset` prop to `Th` component to allow top offset for sticky table headers.

#### 8.2.0 (10 Mar 2020)

-   Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 8.1.1 (19 Feb 2020)

-   Fix: Apply fixed height for cells in rows with `isFavoriteEnabled` turned on.
-   Fix: Remove whitespace around icon when used in a Button.

#### 8.1.0 (19 Feb 2020)

-   Add: `isFavoriteEnabled` property to allow a row to be favorited.
-   Fix: Allow `cellSpacing="none"` to work in first child of `Th` component in data tables.

#### 8.0.4 (30 Jan 2020)

-   Fix: Edge 18 issue with checkbox vertical alignment pushing to bottom.

#### 8.0.0 (22 Jan 2020)

-   Change: Tables using the data appearance now have a fixed height on their table row of 80px, this acts as a minimum height. Update and fix to the centering of the checkbox when height is variable.

#### 7.8.0 (17 Jan 2020)

-   Add: Type for onSelect to allow for Chrome focus workaround

#### 7.7.4 (8 Jan 2020)

-   Fix: Remove state from component to fix bug with persisting selected state. State to be entirely controlled by the parent app instead.

#### 7.7.3 (31 Dec 2019)

-   Fix: Visibility of checkboxes in IE11.

#### 7.7.2 (31 Dec 2019)

-   Fix: Pass `iconSlot` to internal Overflow menu via `Tr` component.

#### 7.7.1 (30 Dec 2019)

-   Fix: Update Overflow menu dependency to fix screenreader issue.

#### 7.7.0 (23 Dec 2019)

-   Add: `isSelectable` to `Tr` component to add checkbox to beginning of component.
-   Add: `isSelectableVisible` to `Tr` component to visually hide checkbox.
-   Add: `label` prop to pass to checkbox.
-   Add: `onSelect` prop to pass function to checkbox.
-   Add: Minimum height for data table cell for when actions are hidden.
-   Add: `cellSpacing` prop to `Th` to allow ability to turn cell spacing off.

#### 7.6.0 (19 Dec 2019)

-   Add: `isSelected` prop to show the table row is active

#### 7.5.0 (19 Dec 2019)

-   Add: isActionsHidden boolean - this hides the actions of the `Tr` component

#### 7.4.0 (19 Dec 2019)

-   Add: density property to table, `comfortable` (default) and `compact` controls the vertical spacing of each cell

#### 7.3.0 (13 Dec 2019)

-   Add: background transition for the data table `Tr`

#### 7.2.0 (4 Dec 2019)

-   Add: `isActive` prop to `Tr` component to apply active state.

#### 7.1.0 (2 Dec 2019)

-   Add: `cellSpacing` prop to allow ability to specify cell spacing or turn it off.
-   Add: `hasBorderBottom` prop to turn on border on the last row of the Table.

#### 7.0.1 (22 Nov 2019)

-   Fix: Add padding class to left and center aligned cells using `Tr` component.

#### 7.0.0 (19 Nov 2019)

-   Change: Update overflow menu dependency

#### 6.0.0 (19 Nov 2019)

-   Change: Remove `className` prop.

#### 5.0.0 (19 Nov 2019)

-   Change: Add mandatory id for tabs so we can generate qa hook

#### 4.2.3 (15 Nov 2019)

-   Fix: Pass `href` in `actions` from `Tr` component.
-   Fix: Defensive styling for links in Overflow menus inside the component.

#### 4.2.2 (14 Nov 2019)

-   Fix: Linting errors.

#### 4.2.1 (14 Nov 2019)

-   Change `appearance` prop to not be required.

#### 4.2.0 (13 Nov 2019)

-   Add: `Tr` component to create a table row with optional actions.
-   Add: `appearance` prop.
-   Add: Data table appearance styles.

#### 4.1.0 (8 Nov 2019)

-   Add: `hasSubtleLink` prop to `Td` component to apply subtle link appearance inside of table cells.

#### 4.0.1 (25 Oct 2019)

-   Change: Update border color.

#### 4.0.0 (23 Oct 2019)

-   Change: Update visual appearance of component.

#### 3.0.4 (18 Jan 2019)

-   Change: th font-size to 14px to align with sketch design

#### 3.0.0 (18 Jan 2019)

-   Change: Rewrite component in Typescript with Type definitions.

#### 2.2.0 (9 Aug 2018)

-   Add `width` property to Tr component for specifying fixed widths.

#### 2.1.0 (11 Jan 2018)

-   Update to font style.

#### 1.0.1 (24 Nov 2017)

-   Remove a test.

#### 1.0.0 (23 Nov 2017)

-   🎉 Initial Release
