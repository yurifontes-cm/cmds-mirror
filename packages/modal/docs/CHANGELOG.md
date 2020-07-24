#### 16.2.1 (24 Jul 2020)
* Fix: onCloseExclusions are lower cased so that even if they're passed in as a non lower cased string, it will compare with a lower cased version of `document.activeElement.tagName` as expected.

#### 16.2.0 (8 Jul 2020)
* Add: Css Custom properties.

#### 16.1.0 (1 Jun 2020)
* Add: `isResponsiveContentHeight` to allow maximum height in structured modals to be turned off.

#### 16.0.0 (20 May 2020)
* Change: Adjust spacing (to match footer) and add bottom border to header of structured and large modals.
* Change: Add maximum height to structured modal (based on viewport).

#### 15.0.1 (19 May 2020)
* Fix: secondary buttons now have the correct focus style

#### 15.0.0 (20 April 2020)
* Change: Introduce a better way to manage consistency between our close buttons. This now brings in a dependency which will need its css brought to any app using it. (we'll need to import `@cmds/close-button/dist/component.css`)

#### 14.2.0 (27 Mar 2020)
* Add: New `structured` appearance, allowing for flexible Modal content with a structured header and footer (if `actions` are supplied).

#### 14.1.0 (26 Mar 2020)
* Add: `isDismissibleOutside` prop to allow the Modal to be dismissed by clicking the area outside of it.
* Add: `onCloseExclusions` prop to allow HTML elements to be excluded from triggering the `onClose` function on keyboard Escape.

#### 14.0.0 (18 Mar 2020)
* Change: Update component structure so that close button is the last focused element in the component.

#### 13.3.0 (16 Mar 2020)

-   Add: `isHtmlBodyScrollable` prop, this prop enables the body content scrollable.

#### 13.2.0 (10 Mar 2020)

– Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

-   Fix: Make ID unique for multiple action buttons.

#### 13.1.0 (13 Jan 2020)

-   Add: ability to override autofocus lock with the `autoFocusLock` property

#### 13.0.1 (20 Dec 2019)

-   Fix: make sure button generates unique ids inside of `actions`

#### 13.0.0 (13 Dec 2019)

-   Change: Make `actions` optional.
-   Fix: Don’t render empty footer when no `actions` are present.

#### 12.4.4 (09 Dec 2019)

-   Fix: Fix the min-height issue on the large modal in the small browser.

#### 12.4.3 (09 Dec 2019)

-   Fix: Fix merge conflict issue.

#### 12.4.2 (06 Dec 2019)

-   Fix: Fix the versioning issue.

#### 12.4.1 (05 Dec 2019)

-   Fix: Fix the styles.

#### 12.4.0 (05 Dec 2019)

-   Add: Added the margin left/right on the modal so there will be enough gabs between the modal and the screen in smaller browsers.
-   Add: Added new prop, isContentCenter, for align the scrollable content center vertically and horizontally.
-   Change: Updated the height to follow vh in a smaller browsers (vertically) in order to avoid having the browser scrollbar.

#### 12.3.2 (04 Dec 2019)

-   Fix: Remove className from Button component.

#### 12.3.1 (04 Dec 2019)

-   Fix: Versining issue.

#### 12.3.0 (29 Nov 2019)

-   Change: When there is no heading, remove the border and padding of the heading.
-   Fix: Update the button top/bottom paddings in the footer matching with design.
-   Fix: The height should have min-height so the modal still looks good with the short content.
-   Fix: Disable autofocus for the FocusLock when scrollable.

#### 12.2.0 (28 Nov 2019)

-   Add: large size to modal

#### 12.1.0 (26 Nov 2019)

-   Add: focus locking to modal

#### 12.0.0 (18 Nov 2019)

-   Change: Remove className prop from modal

#### 11.2.1 (24 Oct 2019)

-   Fix: rollback backdrop filter change due to performance concerns.

#### 11.2.0 (17 Oct 2019)

-   Add: backdrop filter blur to modal.

#### 11.1.0 (16 Oct 2019)

-   Add: takeover appearance, this is a version of the modal where there is no transparent overlay.

#### 11.0.0 (2 Oct 2019)

-   Change: Make `scrollableContent` value `{false}` by default.
-   Fix: Show footer only if `actions` are present.
-   Fix: Remove `tabIndex={0}` from Modal content to remove focus state.

#### 10.1.0 (18 Sep 2019)

-   Add: `id` prop.

#### 10.0.0 (23 Aug 2019)

-   Change: Conditionally display header element based on `heading`.

#### 9.0.1 (15 Aug 2019)

-   Fix: Add box sizing.

#### 9.0.0 (12 Aug 2019)

-   Change: Remove unneeded `position` prop.

#### 8.3.3 (12 Aug 2019)

-   Fix: Add `will-change: transform` for subpixel rendering in Firefox.

#### 8.3.2 (12 Aug 2019)

-   Fix: Remove rem conversion for `width` value to avoid subpixel rendering.

#### 8.3.1 (12 Aug 2019)

-   Fix: Make `scrollableContent` optional in Type definitions.

#### 8.3.0 (9 Aug 2019)

-   Add: `scrollableContent` prop.

#### 8.2.0 (6 Aug 2019)

-   Add: `scrollable` as option for `position` prop.

#### 8.1.0 (1 May 2019)

-   Add: class based api to the modal overlay

#### 8.0.0 (1 May 2019)

-   Change: by default CMDS modal now applies position as a style (fixed is the default), can be set to absolute

#### 7.0.2 (23 Jan 2019)

-   Fix: Add z-index:8 to Modal

#### 7.0.0 (18 Jan 2019)

-   Change: Rewrite component in Typescript with Type definitions.

#### 6.0.0 (09 Jan 2019)

-   Update: Remove the height and position props and make the entir modalbox always scrollable.

#### 5.0.2 (21 Dec 2018)

-   Fix: Remove visibility hidden from animations, this was causing autofocus in inputs not to work.

#### 5.0.1 (28 Nov 2018)

-   Fix: an issue where the layout of actions weren't positioned well cross browser (particularly IE11).

#### 5.0.0 (26 Nov 2018)

-   Change: Rename `toggleActive` to `onClose`.

#### 4.1.0

-   Change: make actions extensible

#### 4.0.0

-   Update: Change the component markup to make it easier to use.
-   Change: Extract CMDS button peer dependency to prevent css overlap

#### 3.0.0

-   Remove: Focus Trap from Modal - due to stability issues around Focus trap and its interaction with Insights, we will restore this when we can garauntee there aren't major side effects

### 2.2.0

-   Feature: Add onOpen callback, a function that will be passed when the modal first mounts.

#### 1.0.0

-   🎉 Initial Release
