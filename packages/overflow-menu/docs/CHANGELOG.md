#### 7.1.0 (25 Mar 2021)
* Add: `width` property that accepts a string. Can accept pixels, rem, viewport units, and `auto`.

#### 7.0.0 (9 Feb 2021)
- Change: hover colour on all items to `$cmds-g-color-bg-light`.

#### 6.1.0 (20 Oct 2020)

-   Add: `isDisabled` to disable individual menu item.

#### 6.0.0 (20 Oct 2020)

-   Change: when className is supplied to a `buttonSlot` button this now overrides the classes which give style to the button.

#### 5.0.4 (07 Sep 2020)

-   Add: `js-overflow-menu-trigger` to make it easier to tell when the overflow menu trigger element is active
-   Add: `js-overflow-menu-item` to make it easier to tell when the overflow menu item element is active

#### 5.0.3 (19 Aug 2020)

-   Fix: Move Dependencies with CSS into peer dependencies.

#### 5.0.1 (19 Aug 2020)

-   Fix: Up arrow while the trigger is focused, will now open the menu focused on the last item
-   Fix: Links in the overflow items will now correctly navigate.

#### 5.0.0 (14 Aug 2020)

-   Change: Update spacing between trigger and menu to be 8px, in all orientations

#### 4.5.0 (8 Jul 2020)

-   Add: Css Custom properties.

#### 4.4.0 (01 Jul 2020)

-   Add: `menuTitle` to improve the button text for screen reader

#### 4.3.0 (30 Jun 2020)

-   Add: `isLinkNewWindow` to allow menu item links to open in a new tab/window.

#### 4.2.0 (19 May 2020)

-   Add: `buttonSlot` to allow for custom triggers, and `isDisabled` to disable the trigger button

#### 4.1.4 (15 May 2020)

-   Remove: react preview app as a dependency as this was clearly a mistake.

#### 4.1.0 (23 Mar 2020)

-   Add: `hasDivider` prop, this prop adds a divider to the Overflow menu’s item.
-   (tailed) Add: `qaOverride` prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 4.0.1 (30 Dec 2019)

-   Fix: Remove `aria-live` to stop screen reader constantly announcing button text.

#### 4.0.0 (17 Dec 2019)

-   Add: `iconSlot` prop for the ability to add an icon to the left of the Overflow menu item’s text.
-   Change: Adjust padding to visually accommodate icon.

#### 3.3.0 (27 Nov 2019)

-   Add: Enhanced keyboard support. `End` will go the last item, `Home` will go to the first item. `a-z` will match the next item that starts with that letter.

#### 3.2.0 (25 Nov 2019)

-   Add: Viewport collision detection on button press. If the overflow menu is close to the edge of the bottom of the viewport, it will estimate the height of the menu and try to determine if there is enough visibile height remaining on the window, if there is not - it will switch the overflow menu to launch from above.

#### 3.1.0 (25 Nov 2019)

-   Add: Keyboard control - Escape closes, Tab closes, Up/down arrow cycle through overflow menu.

#### 3.0.0 (19 Nov 2019)

-   Change: enforce id's on overflow menu item, this is so we can generate qa-hooks. Parent will pass its id to each child so we can generate unique qa hooks for each item.
-   Change: we now allow a link with an onclick on the menu item.

#### 2.2.1 (12 Nov 2019)

-   Fix: Prevent the ability to get an invalid id

#### 2.2.0 (6 Nov 2019)

-   Add: Hover and active states.

#### 2.1.2 (25 Oct 2019)

-   Fix: Make `onClose` function optional.

#### 2.1.1 (25 Oct 2019)

-   Fix: Adjust hit area of trigger.

#### 2.1.0 (25 Oct 2019)

-   Fix: Add `isActive` prop.

#### 2.0.0 (24 Oct 2019)

-   Change: Update CSS for improved visual appearance.
-   Change: Rename child component to `OverflowMenuItem`.
-   Change: Replace custom trigger functionality with OverflowIcon.
-   Change: Correct positioning values.
-   Add: `href` prop to `OverflowMenuItem` for adding a link.
-   Add: `offsetHorizontal` and `offsetVertical` props.
-   Add: Internal classes to component and child components.
-   Change: Move `onClick` function to `OverflowMenuItem`.
-   Change: Remove `width` prop and apply width using CSS.
-   Change: Remove `isActive` prop as component will always be controlled.
-   Change: Temporarily remove keyboard accessible solution.
-   Change: Overall refactor of component and styles.
-   Add: `isDestructiveAction` to highlight menu item.

#### 1.0.0 (16 Aug 2019)

-   🎉 Initial Release
