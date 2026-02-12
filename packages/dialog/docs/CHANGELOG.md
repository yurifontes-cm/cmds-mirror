#### 16.3.0 (12 Feb 2026)
* CreateDialog: Add `hasCloseButton`, which allows the close button to be hidden.
* CreateDialog: Add `isDismissibleOutside`, which allows dismissing the dialog by clicking outside to be disabled.

#### 16.1.0 (11 Dec 2025)
* PromotionalDialog: Add `hasCloseButton`, which allows a close button to be shown.

#### 16.0.0 (15 Apr 2025)
* Change: Remove outer padding for takeover appearance.

#### 15.1.1 (3 Oct 2024)
* Fix: Issue where added border caused double scrollbars on full screen height.

#### 15.1.0 (30 Sep 2024)
* Add: ability to set `lozengeText` on `<CreateDialogPanel>`

#### 15.0.0 (13 Aug 2024)
* Change: box-shadows point to `--cmds-g-shadow-level-overlay`.

#### 14.3.0 (16 Jul 2024)
* Add: `--cmds-interface-dialog-inner-wrapper-border-color` custom prop for border colour. Is transparent by default.
* Add: `--cmds-interface-dialog-inner-wrapper-box shadow` custom prop for box shadow.

#### 14.2.0 (24 Jun 2024)
* Add: `hideDisplaySlot` property to hide `displaySlot` when there is limited horizontal space.

#### 14.1.0 (7 Mar 2024)
* Add: `footerSlot` to ChoiceDialog for a custom footer. This will override `primaryButtonSlot` and `secondaryButtonSlot`. Unlike in the Dialog component, this slot will already have spacing applied to visually align with the spacing in the ChoiceDialog.

#### 14.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 13.1.0 (11 Jan 2024)
* Fix: ChoiceDialog margin and actions on smaller viewports.
* Fix: Update experience of AlertDialog on smaller viewports to match ChoiceDialog.

#### 13.0.0 (22 Dec 2023)
* Remove: Deprecate ContentDialog. ChoiceDialog can be used in place of the ContentDialog. The main feature of the sticky footer can now be applied with ChoiceDialog and `isFooterSticky={true}`. [See migration guide](https://git.campmon.com/CMDS/cmds/wiki/CMDS-Dialog-upgrade-guide) for more details.
* ChoiceDialog: Add `hasCloseButton`, which allows a close button to be shown.

#### 12.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 12.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 11.0.0 (1 Nov 2023)
* Change: Font stack from Graphik to Open Sans and font weight from 500 to 600 in CreateDialog panel title.

#### 10.0.1 (26 Oct 2023)
* Fix: scaling when zooming in on the dialog (switching from px to rem).

#### 10.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 9.1.1 (22 Sep 2023)
* Fix: `PromotionalDialog` defaults `width` no longer required. `isDismissibleOutside` correctly set to true.

#### 9.1.0 (15 Sep 2023)
* Add: `<PromotionalDialog />` variant.

#### 9.0.0 (11 Sep 2023)
* Change: center `<ChoiceDialog />` vertically.

#### 8.0.0 (9 Aug 2023)
* Change: Remove “Close” tooltip from close button.
* Add: CSS custom properties for global theming/customisation.
* Change: Force `link` buttons in `actionSlot` to be `link-secondary` appearance through JS instead of CSS.
* Change: Explicitly set font-size to regular and small CMDS buttons inside of dialog.
* Change: Remove CSS associated with close button since this is handled by the IconButton import.

#### 7.1.0 (7 Jun 2023)
* Add: Custom property for dialog overlay background color.

#### 7.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 6.0.0 (10 Aug 2022)
* Change: Replace close button to use CMDS IconButton.

#### 5.1.0 (24 May 2022)
* Add: Focus ring to close button.

#### 5.0.2 (20 May 2022)
* Fix: Hide horizontal scrollbar in scrollable dialogs when horizontal scrolling is not needed.

#### 5.0.1 (6 May 2022)
* Fix: Reduce CreateDialog content spacing to 24px.

#### 5.0.0 (4 May 2022)
* Change: Reduce horizontal spacing to 24px.
* Change: Darken focus color of header action button.
* Change: Increase font size of footer secondary actions.

#### 4.0.0 (23 Mar 2022)
-   Update: Add forwardRef in Dialog component.
-   Add: new content dialog

#### 3.11.4 (18 Feb 2022)
* Fix: Increase Dialog `z-index` layer to `10` to address issue in Campaigns with toasts obscuring dialog actions.

#### 3.11.3 (17 Feb 2022)
* Fix: Close button tooltip getting overlapped by content.

#### 3.11.1 (14 Jan 2022)

-   Fix: Small screen responsive `ChoiceDialog` footer buffer to handle the scrollable content.

#### 3.11.0 (14 Jan 2022)

-   Add: Small screen responsive optimization to `ChoiceDialog` for sub `550px` sizes, matching the behaviour of `CreateDialog`.

#### 3.10.4 (14 Sep 2021)

-   Fix: Elevation on create dialog to be elevation level 2 in line with the other dialogs.

#### 3.10.3 (26 Jul 2021)

-   Change: Minimum spacing around dialogs is changed from `$cmds-g-space-large` to `$cmds-g-space-small`.

#### 3.10.2 (7 Jul 2021)

-   Fix: Make close button icon in `CreateDialog` `display: block` to avoid whitespace issue.
-   Change: Hover state of panels in `CreateDialog` to differentiate it from focus state.
-   Change: Spacing between panels in `CreateDialog`.

#### 3.10.1 (6 Jul 2021)

-   Fix: z-index issue with tooltip in `CreateDialog`

#### 3.10.0 (6 Jul 2021)

-   Add: Close button hover and focus state made consistent with `DrinksMenu`

#### 3.9.2 (6 Jul 2021)

-   Fix: visual fixes to better align with design.

#### 3.9.0 (5 Jul 2021)

-   Add: `ChoiceDialog` to make it easier to implement the choice dialog pattern.

#### 3.8.0 (5 Jul 2021)

-   Add: `CreateDialog` export. This is a wrapper for the `Dialog` which will enable developers to more consistently implement creation dialogs.

#### 3.7.0 (1 Jul 2021)

-   Add: `AlertDialog` to make it easier to implement the alert dialog pattern.

#### 3.6.3 (18 May 2021)

-   Fix: Set font size for buttons to avoid font size inheritance.

#### 3.6.2 (7 May 2021)

-   Fix: Override for `<Button>` `link` appearance, is now also applied for `link-secondary` in the footer.

#### 3.6.1 (4 May 2021)

-   Fix: when `isHtmlBodyScrollable` is true, we no longer change the style of the body.

#### 3.6.0 (27 Apr 2021)

-   Add: Infotip for close button.
-   Fix: Remove box shadow on takeover appearance.

#### 3.5.0 (20 Apr 2021)

-   Add: `version` prop to manage visual breaking changes.

#### 3.4.0 (6 Apr 2021)

-   Change: Update positioning of close button.

#### 3.3.0 (30 Mar 2021)

-   Add: `maxHeight` to Dialog to give users the ability to override the `maxHeight` provided by our dialog configurations. This will only have a meaningful effect on the `isFullScreenHeight`.

#### 3.2.0 (29 Mar 2021)

-   Change: border-radius from `4px` to `8px`.

#### 3.1.0 (26 Mar 2021)

-   Add: Elevation level 2 to `Dialog` visual appearance.

#### 3.0.0 (22 Mar 2021)

-   Change: `Dialog` overlay now using a darker Envelope colour at opacity 25%.

#### 2.3.0 (29 Jan 2021)

-   Add: `isScrollable` to enable the entire Dialog to be scrollable. May be desired if `isContentScrollable={false}` or if `hasDividers={false}`, or if dialog has a large amount of content.

#### 2.2.0 (10 Nov 2020)

-   Add: `isContentScrollable` to allow the ability to stop overflowing items from increasing dialog contents, which usually results in scrolling.

#### 2.1.1 (15 Sep 2020)

-   Remove: the in-built exclusion for inputs while we investigate why it wasn't working as expected.

#### 2.1.0 (11 Sep 2020)

-   Add: in-built exclusions to escape key interaction in the modal to reduce the need for writing the same code over and over. If an overflow-menu or an inline-dialog is focused we prevent escape key triggering. If a CMDS Input is focused and it has text in it, we prevent the escape key triggering. This is to prevent scenarios where we have search fields inside of Dialogs that need to be cleared by escape key and scenarios where we have menus or inline-dialogs inside of a dialog that need the escape key to stay local to those elements.

#### 2.0.0 (11 Sep 2020)

-   Change: `hasCloseButton: false` now no longer prevents the escape key from triggering the `onClose` function, as newer Dialogs now don't have close buttons.
-   Change: The id's on Button actions has changed as this was carried over from our older Modal components, the pattern is now always `dialog-button-${id}-${index}`

#### 1.0.1 (26 Aug 2020)

-   Fix: issue where click outside triggered inside.

#### 1.0.0 (19 Aug 2020)

-   🚀 First stable release.

#### 0.2.4 (13 Aug 2020)

-   Remove: onCloseExclusions, recommendation is to manage this behaviour via the onClose function.

#### 0.2.3 (7 Aug 2020)

-   Fix: Linting errors.

#### 0.2.2 (6 Aug 2020)

-   Fix: Make all dividers available when `footerSlot` is used over `actionSlot`.

#### 0.2.1 (24 Jul 2020)

-   Fix: onCloseExclusions are lower cased so that even if they're passed in as a non lower cased string, it will compare with a lower cased version of `document.activeElement.tagName` as expected.

#### 0.1.0 (8 Jul 2020)

-   Add: CSS Custom properties.

#### 0.0.4 (3 Jul 2020)

-   Fix: Update package.json component category.

#### 0.0.3 (3 Jul 2020)

-   Change: Make `id` required.
-   Fix: Export for variables file.

#### 0.0.2 (3 Jul 2020)

-   Fix: Make `footerSlot` optional.

#### 0.0.1 (3 Jul 2020)

-   🧪 Experimental release.
