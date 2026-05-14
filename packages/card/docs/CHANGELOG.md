#### 19.2.1 (14 May 2026)
* Fix: add defensive structure of automatic class propagation so it doesn't do funny things with BEM modifiers.

#### 19.2.0 (14 May 2026)
* Add: propagate classname through children so that the children can be styled without overriding CMDS selectors.

#### 19.1.0 (5 Mar 2025)
* Change: add `isSelected` and `onSelect` to Base Card

#### 19.0.0 (22 Jan 2025)
* Change: Base Card and Card now have `position: relative` by default.

#### 18.0.0 (14 Aug 2024)
* Change: update dev dependencies, defensive major update.

#### 17.0.0 (13 Aug 2024)
* Change: connect box-shadow to `--cmds-g-shadow-level-panel`.

#### 16.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 15.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 15.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 14.0.0 (11 Dec 2023)
* Remove: `defaultMenuPosition` property. The OverflowMenu will now always be positioned `right` unless there is not enough space in the viewport,
in which case it will be positioned in the opposite direction.

#### 13.0.0 (12 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 12.1.0 (25 Aug 2023)
* Add: State based QA hook for loading `qa-card-is-loading`.

#### 12.0.1 (21 Aug 2023)
* Fix: Change default value of `defaultMenuPosition` to `right` to coincide with OverflowMenu update.

#### 12.0.0 (16 Aug 2023)
* Update: `OverflowMenu` package.
* Add: CSS custom properties for global theming/customisation.
* Change: Replace local custom properties with global custom properties for checkbox control styling.
* Change: Rename classes to use UK/Australian spelling for “favourite”. There are no changes to `id`s.
* Change: Rename `onFavorite` property to `onFavourite`.
* Change: Rename `isFavorited` property to `isFavourited`.
* Change: Update favourite/star styling to match Table component.
* Change: Update `BaseCard` custom props to point directly to values instead of custom props.

#### 11.0.0 (27 Apr 2023)
* Add: New `BaseCard` export for a simple version of a card. Can be used to build a more custom card.
* Change: Update `Card` component to be function based.
* Change: Show checkboxes at all times in selectable cards.
* Remove: `isSelectable` property from `Card`; supplying `onSelect` alone will determine whether a card is selectable.
* Remove: `isFavoriteEnabled` property from `Card`; supplying `onFavorite` alone will determine whether a card is able to be favorited/starred.
* Remove: `isCustomActionsAlwaysVisible` from `Card`.
* Remove: `isSelectableVisible` property as checkboxes are always visible.

#### 10.0.0 (16 Dec 2022)
* Change: Externalise `@solar/react-checkbox` dependency.

#### 9.0.0 (7 Dec 2022)
* Change: Replace checkbox in selectable cards with `@solar/react-checkbox`.

#### 8.0.0 (7 Oct 2022)
* Change: replace Choice with Checkbox, this is a breaking change due to the possibility of Checkbox not being present on the monolith.

#### 7.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 6.0.0 (4 Nov 2021)
* Update: Remove `layout` and `thumbnailSize` properties.
* Update: Update `titleContent` type to be ReactNode.
* Add: `isThumbnailLinked` to turn the thumbnail link on or off.
* Add: `isTitleLinked` to turn the title link on or off.
* Add: Custom property interface. Following the pattern `--cmds-interface-card-<property>` this is intended for use in media queries where we need to override a size at a specific screen size. Some spacing and border width is determined by the values you set. The available properties are:
    - `--cmds-interface-card-spacing` (complete value with units; spacing for content area)
    - `--cmds-interface-card-bottom-spacing` (complete value with units; does not apply when favorite or actions menu is present)
    - `--cmds-interface-card-width` (complete value with units, can also use values such as `min()`)
    - `--cmds-interface-card-background-color` (color only)
    - `--cmds-interface-card-border-color` (color only)
    - `--cmds-interface-card-border-radius` (complete value with units)
    - `--cmds-interface-card-box-shadow` (complete value with size and color)
    - `--cmds-interface-card-transition` (complete value with property, duration, and delay)
    - `--cmds-interface-card-title-font-size` (font size of title only; use `titleContent` for more custom option)
    - `--cmds-interface-card-title-line-height` (line height of title only)
    - `--cmds-interface-card-thumbnail-height` (complete value with units, can also use values such as `min()`)
    - `--cmds-interface-card-thumbnail-width` (complete value with units, can also use values such as `min()`)

#### 5.9.1 (16 Jun 2021)
* Fix: Update dependency to Icon to reduce noise.

#### 5.9.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 5.8.3 (15 Jan 2021)
* Fix: Full-width `layout` thumbnails to handle narrower aspect-ratios.

#### 5.8.2 (14 Jan 2021)
* Fix: Full-width `layout` image scaling.
* Fix: Allow `titleContent` for `layout="gallery"`.

#### 5.8.1 (14 Jan 2021)
* Fix: `layout` gallery to be more flexible by changing the card width to a range of 100% to 332px, and removing the `max-width` from the thumbnail.

#### 5.8.0 (14 Jan 2021)
* Add: `layout` property to allow variants for card size.
* Add: `thumbnailSize` property to allow variants for thumbnail size.

#### 5.7.1 (27 Oct 2020)
* Fix: Update highlight background color to use css-internal token.

#### 5.7.0 (21 Oct 2020)
* Add: `isHighlighted` prop for highlighting a Card when it is in a transitioning state.

#### 5.6.0 (16 Sep 2020)
* Add: ability for `customActionSlot` to be standalone and not require `actions` to render. This will always be visible if this is used in this way.

#### 5.5.0 (19 Aug 2020)
* Add: `defaultMenuPosition` to customise which direction the card's action menu opens.

#### 5.4.1 (19 Aug 2020)
* Fix: Move Dependencies with CSS into peer dependencies.

#### 5.4.0 (8 Jul 2020)
* Add: CSS Custom properties

#### 5.3.1 (25 Jun 2020)
* Fix: CSS specificity to combat inheritance issue for `isSelectable` checkbox.

#### 5.3.0 (23 Jun 2020)
* Add: `customActionSlot`, a prop allowing a space at the footer of the `Card` component to add additional buttons. This slot is only visble on hover/focus-within. To change this default behaviour a boolean `isCustomActionsAlwaysVisible` allows us to show these actions always.

#### 5.2.0 (1 Apr 2020)
* Add: `aboveTitleSlot` prop as an ability to insert overflowing content for the `title` area.

#### 5.1.0 (26 Mar 2020)
* Fix: Vertically align title text with `titleIcon`.
* Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 5.0.0 (20 Feb 2020)
* Add: `isFavoriteEnabled` property to allow a Card to be favorited.
* Change: Replace `icon` functionality with `isFavoriteEnabled` boolean.

#### 4.3.0 (18 Feb 2020)
* Add: `titleContent` - a property for providing text based dom nodes to the title (wbr, em, span, strong)

#### 4.2.0 (14 Feb 2020)
* Add: Styling for text inside of `thumbnailSlot`.

#### 4.1.1 (13 Feb 2020)
* Fix: Vertically align `titleIcon`.

#### 4.1.0 (12 Feb 2020)
* Add: `titleIcon` to provide an icon that appears inline before the card’s title.

#### 4.0.0 (11 Feb 2020)
* Change: Update font size of card title to 20px.

#### 3.1.0 (29 Jan 2020)
* Add: border bottom to the image thumbnail

#### 3.0.0 (21 Jan 2020)
* Change: minimum for actions to display to 0

#### 2.3.0 (17 Jan 2020)
* Add: Type for onSelect to allow for Chrome focus workaround

#### 2.2.2 (8 Jan 2020)
* Fix: Remove state from component to fix bug with persisting selected state. State to be entirely controlled by the parent app instead.

#### 2.2.1 (2 Jan 2020)
* Fix: Rename icon prop for component to `icon`.

#### 2.2.0 (31 Dec 2019)
* Add: `isActionsHidden` to hide the actions of the component.
* Add: `isSelected` prop to show the component is active.
* Add: `isSelectable` to add checkbox to component.
* Add: `isSelectableVisible` to visually hide checkbox.
* Add: `label` prop to pass to checkbox.
* Add: `onSelect` prop to pass function to checkbox.
* Fix: Pass `iconSlot` to internal Overflow menu.

#### 2.1.0 (4 Dec 2019)
* Add: `isActive` prop to apply active state.

#### 2.0.4 (2 Dec 2019)
* Fix: Add qa hook for component.

#### 2.0.3 (27 Nov 2019)
* Fix: Add hover state for component.

#### 2.0.2 (22 Nov 2019)
* Fix: Allow link to be rendered when Card is still loading.

#### 2.0.1 (22 Nov 2019)
* Fix: Image flexbug in IE11.

#### 2.0.0 (22 Nov 2019)
* Change: `subtitle` now accepts type node.
* Change: `title` to be required type string. Now required so that a full title is supplied to the anchor tag.

#### 1.1.0 (21 Nov 2019)
* Add: Background color to thumbnail area.
* Add: `thumbnailSlot` to add thumbnail node. Will take preference over `thumbnailUrl`.
* Add: `CardThumbnailIcon` to add icon in thumbnail area.
* Fix: Render link only when Card has loaded.

#### 1.0.0 (19 Nov 2019)
* Change: update overflow menu dependency for qa hooks and pass id to items

#### 0.2.8 (15 Nov 2019)
* Fix: Pass `href` in `actions`.

#### 0.2.7 (6 Nov 2019)
* Fix: Adjust thumbnail to be aligned to the top

#### 0.2.6 (6 Nov 2019)
* Fix: Adjust margin and padding of overflow actions.

#### 0.2.5 (4 Nov 2019)
* Fix: Add local line clamp utility to truncate card title.

#### 0.2.4 (30 Oct 2019)
* Fix: Pass `onClick` to Overflow menu item.

#### 0.2.3 (30 Oct 2019)
* Fix: Add defensive line height to overflow actions trigger.

#### 0.2.2 (30 Oct 2019)
* Fix: Add `display: flex` to icon slot.

#### 0.2.1 (29 Oct 2019)
* Fix: Add `title` for anchor element.

#### 0.2.0 (29 Oct 2019)
* 🎉 Initial Release
