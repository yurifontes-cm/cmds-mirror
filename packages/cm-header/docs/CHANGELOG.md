#### 25.6.1 (20 Apr 2026)
* Fix: Highlight signup forms when on signup forms.

#### 25.6.0 (15 Apr 2026)
* Remove: Removed Integrations link from the header.
* Add: Add Signup Forms link to the header.
* Add: Add Integrations link to the members nav for agencys.

#### 25.5.0 (09 Dec 2025)
* Add: Added Websites link to the header.

#### 25.4.0 (21 Oct 2025)
* Add: Added Marketing monitor link to the header.
* Change: Medium screen breakpoint increased from 1132px to 1200px to cater for the new link.

#### 25.3.1 (11 Jul 2025)
* Change: Clients nav link now conditionally rendered based on agencyoverview permission.

#### 25.3.0 (07 Jul 2025)
* Add: Overview tab for CmHeader, controlled by agencyoverview permission.
* Change: Clients tab link now conditionally rendered based on agencyoverview permission.

#### 25.2.0 (12 Jun 2025)
* Add: `onEventEmitted` function for Notification events for analytics.

#### 25.1.0 (10 Jun 2025)
* Add: `onEventEmitted` function for hooking into events for analytics.

#### 25.0.2 (21 May 2025)
* Fix: Ensure search only shows it they have the search feature enabled AND they are an admin.

#### 25.0.1 (14 Apr 2025)
* Fix: issue where quick menu search disappeared on light backgrounds.

#### 25.0.0 (31 Mar 2025)
* Remove: Quick menu

#### 24.0.3 (25 Mar 2025)
* Fix: issue where it couldn't match a highlight.

#### 24.0.2 (25 Mar 2025)
* Fix: Quick menu make icon colour more prominent and correct search icon.
* Fix: Make focus / hover colour more prominent in search results.

#### 24.0.1 (25 Mar 2025)
* Fix: Remove quick menu injecting `globalSearch` query string.

#### 24.0.0 (25 Mar 2025)
* Change: menu links can now have onClick handlers which will set them up as buttons.

#### 23.1.0 (19 Mar 2025)
* Add: Experimental QuickMenu under `search` flag.
 
#### 23.0.0 (30 Sep 2024)
* Remove: `appswitcher` prop from permissions.

#### 22.1.0 (14 Aug 2024)
* Add: `$cmds-g-animation-reveal` to DropDownMenu
* Add: connect border within menu to `--cmds-g-color-border-secondary`.

#### 22.0.0 (13 Aug 2024)
* Change: attach menu shadows to `--cmds-g-shadow-level-menu`, menu backgrounds to `--cmds-g-color-background-menu` and text on menus to `--cmds-g-color-text-secondary`.

#### 21.0.5 (11 March 2024)
* Change: Revert changes made in #17.2.3 (3 August 2023), removing all checks against feature flag (525)

#### 21.0.3 (7 Feb 2024)
* Fix: Update alternate greys on light header to use `#64748d` and blues on drop down menus to `#1a6ee4`.

#### 21.0.1 (6 Feb 2024)
* Fix: Darker text greys now use `$cmds-g-color-text-primary`.

#### 21.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 20.0.0 (9 Jan 2023)
* Remove: Caret icon next to avatar.
* Fix: Typo in URL for switching clients in Agency header.

#### 19.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 19.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 18.4.0 (12 Dec 2023)
* Add: standalone `<CmAgencyAdminHeader />` component specifically for rendering the Agency admin panel which requires no `clientId`, no `clientName` and no `clients` to render.

#### 18.3.2 (11 Dec 2023)
* Fix: Agency active color from `#19a9e5` to `#428cf4`

#### 18.3.0 (26 Oct 2023)
* Add: `appSwitcher` property to `CmHeader` permissions.

#### 18.2.1 (24 Oct 2023)
* Fix: `ActiveLayerContext` broke the header, replaced with `ExternalActiveLayerContext`

#### 18.2.0 (24 Oct 2023)
* Add: export for `ActiveLayerContext` which can trigger the header's active state to manage z-index.
* Add: custom property for z-index `--cmds-interface-cm-header-zindex` for controlling active layer externally.

#### 18.1.0 (23 Oct 2023)
* Add: `customSlot` to open up a custom React node between the notification bell and the member navigation.

#### 18.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 17.2.4 (8 September 2023)
* Add: support for managefeatures (new agency sub-menu of client settings)

#### 17.2.3 (3 August 2023)
* Change: Insights tab of the client navigation is switched between `/insights/{clientId}/` and `/analytics/{clientId}/` depending on feature flag check (525)

#### 17.2.0 (27 Jul 2023)
* Add: Flag for search path in member navigation, and link to search path.

#### 17.1.5 (23 Jun 2023)
* Add: Add instrumentation and autofocus to cmHeader client switcher (Agency)

#### 17.1.3 (19 Jun 2023)
* Change: make media queries REM-based to better accomodate text zooming.

#### 17.1.2 (4 Apr 2023)
* Fix: Behavior of cmHeader on TabsMode is not different.

#### 17.1.1 (29 Mar 2023)
* Fix: AccountType check in Member Navigation now treats MultiTeam and Agency as the same for what links should appear.

#### 17.1.0 (18 Jan 2023)
* Add: "SMS setup" menu item under `smsSettingsPage` flag as a link to Compose team's new sms settings page.

#### 17.0.0 (29 Sep 2022)
* Update: CMDS Input dependency version.
* Fix: Remove unneeded CSS import.

#### 16.1.12 (01 Jul 2022)
* Change: SettingMenu removed `API` from `Analytics & API` to `Analytics`
* Change: SettingMenu add new menu item `API & integrations`

#### 16.1.11 (26 Apr 2022)
* Change: SettingMenu now displays an underscore when active page is `client-settings` or `templates`
* Change: Letter spacing for Settings button text
* Change: Settings menu is displayed a little bit up and right

#### 16.1.10 (31 Mar 2022)
* Change: `Users` link was renamed to `People` in our cm-header SettingMenu
* Change: `Settings` replaces `My Templates` and `Client settings` in the Small Screen responsive menu when `clientsettingsrefresh` flag is enabled

#### 16.1.8 (24 Mar 2022)
* Change: `/client/` was removed from SettingMenu url because we support a new url format in the backend

#### 16.1.1 (11 Mar 2022)
* Fix: view plans hides on small screens

#### 16.1.0 (7 Mar 2022)
* Add: SettingsMenu under `clientsettingsrefresh` flag as an alternate display option for 'My templates / client settings' tied to Elevate team's Client settings / admin overview refresh work.
* Add: responsive mode for the notification inbox. Previously it would jump outside the screen when opened.
* Fix: Notification inbox button would re-open the popup when clicked again.
* Add: `Mark as read` now closes the notification inbox automatically, also added `Close` button to assist with smaller screens.
* Fix: Notifcation bell had issues with keyboards hitting enter / tab, it now no longer spits out a querySelector error.
* Add: Quality of life improvement for preview app now shows all the different permissions permutations.
* Add: Better emphasis on 'Clients' with a bolder heading for the responsive agency client navigation
* Change: colour of the border in the `CollapsedMenuList` that divides navigation items to an envelope colour (#5D5D65) in response to design feedback.

#### 16.0.7 (3 Mar 2022)
* Fix: Change hiding of person name to small breakpoint to avoid breaking regression tests

#### 16.0.6 (3 Mar 2022)
* Change: replace `<Divider />` component with `::before` pseudo element so that the list items are valid html.

#### 16.0.5 (3 Mar 2022)
* Add: defensive width on menu for agency due to long client names.

#### 16.0.4 (1 Mar 2022)
* Change: Update agency CollapsedMenuList to have dark/light versions of the navigation
* Change: Update cascade animation to include agency, and have limit of 10 or below links for the cascade
* Change: Update CollapsedMenuList focus and active link states

#### 16.0.3 (28 Feb 2022)
* Change: Update breakpoints to collapse below 1024px, and have spacing changes between 1024px and 1132px

#### 16.0.2 (25 Feb 2022)
* Fix: Ensure qahooks in dropdown menu match the ones in the menu list on desktop.

#### 16.0.1 (24 Feb 2022)
* Fix: Rename root variable to `--cmds-agency-background-color`

#### 16.0.0 (24 Feb 2022)
* Change: Add small-screen-friendly menu to agency account type.
* Change: Add focus states to agency avatar.
* Fix: Align the client caret and dropdown icons with text in large screen mode.

#### 15.2.0 (16 Feb 2022)
* Add: better breakpoint handling between 1024px and 1280px.

#### 15.1.3 (2 Feb 2022)
* Fix: missing type for `admin` in active pages.

#### 15.1.2 (2 Feb 2022)
* Fix: missing type for `customize` in active pages.

#### 15.1.1 (12 Jan 2022)
* Fix: takeover menu needs scroll for small height

#### 15.1.0 (12 Jan 2022)
* Change: Change location of View plans call to Member Navigation action when in small screen

#### 15.0.0 (10 Jan 2022)
* Change: Add small-screen-friendly menu to direct account type.
* Change: Add focus states to navigation items.

#### 14.2.0 (16 Dec 2021)
* Change: remove hasHeaderHelpLink permission and remove help link

#### 14.1.0 (25 Aug 2021)
* Change: added hasHeaderHelpLink permission to the permissions to show and hide the help link

#### 14.0.7 (30 Jul 2021)
* Change: overview link no longer checks for FF 525 and permanently uses the modern `/overview/{clientId}` url

#### 14.0.4 (25 Jun 2021)
* Change: lists & subscribers link now uses the modern `/audience/{clientId}` url

#### 14.0.3 (1 Jun 2021)
* Fix: client billing link needs a '/' at the end to work in deploy environment

#### 14.0.2 (28 May 2021)
* Add: new member link to billing page for pay-as-you-go clients

#### 14.0.1 (20 May 2021)
* Add: QA hook `qa-logged-in-member-name` at AvatarMenuButton

#### 14.0.0 (20 May 2021)
* Remove: Browser unsupported banner as it's now a standalone package.

#### 13.0.2 (17 Mar 2021)
* Change: Overview tab of the client navigation is switched between `/` and `/overview/{clientId}` depending on feature flag check (525)

#### 13.0.0 (17 Mar 2021)
* Change: QA hook for Lists & subscribers navigation tab is now `qa-nav-main-link-lists-and-subscriber` (matching existing)

#### 12..0.1 (15 Mar 2021)
* Change: `CM Commerce` to `Commerce`
* Fix: `Commerce` header item link opens is new tab based on config

#### 12.0.0 (3 Mar 2021)
* Add: `CM Commerce` header item, with the tab button linking to the CM Commerce login portal.

#### 11.0.1 (2 Mar 2021)
* Fix: Browser support criteria to better match our current supported browsers.

#### 11.0.0 (21 Feb 2021)
* Change: update `forwardRef` types.

#### 10.0.0 (13 Nov 2020)
* Change: Change 'update' to 'View plans' in pricing pill.

#### 9.0.1 (11 Nov 2020)
* Change: Remove feature flag check (486) for switching in-app notification fetch URLs between CmAPI (Monolith) and CmAPI.AccountManagement. Always use CmAPI.AccountManagement.

#### 9.0.0 (24 Sep 2020)
* Change: For the integrations tab, to use the name 'Integrations' instead of 'App Store'

#### 8.1.0 (25 Sep 2020)
* Add: ability to use `templates` and `client-settings` as active pages in the header component.

#### 8.0.4 (24 Sep 2020)
* Fix: ClientId's missing in site navigation links for Automation/Transactional/Campaigns/Subscribers.

#### 8.0.3 (9 Sep 2020)
* Change: Use feature flag check (486) to switch in-app notification fetch URLs to CmAPI.AccountManagement.
* Fix: Local storage cache signaling there are no in-app notifications to show now implements correct expiry period of 24 hours.

#### 8.0.2 (3 Jul 2020)
* Fix: properly cater for localcreatesend.com for logo by returning origin as baseurl

#### 8.0.1 (3 Jul 2020)
* Fix: localdev proxy version of the Agency header to be able to render the logo

#### 8.0.0 (22 Jun 2020)
* Change: Bring the `GettingStarted` request logic into the CmHeader `Indicator` component.

#### 7.8.2 (22 Jun 2020)
* Fix: Client agency search is now no longer case sensitive as expected.

#### 7.8.1 (5 Jun 2020)
* Fix: Make the 'setup guide indicator' display none by default like with header.ascx so it can be treated similarly. We may want to later add the call to check the microservice into the header, but for now this gives us some level of parity.

#### 7.8.0 (4 Jun 2020)
* Add: Browser warning for unsupported browsers

#### 7.7.1 (2 Jun 2020)
* Fix: Ensure that client switcher is not shown if the person has only one client and is not an admin

#### 7.7.0 (20 May 2020)
* Add: `isHeaderReady` render prop to `<HeaderDataProvider>` this is intended to be a simpler way to let the app know when the Header component is ready to render so it doesn't render default options first.

#### 7.6.0 (18 May 2020)
* Add: QA hook for selected client in header menu. Allows for retrieving the selected client name from the menu in regression tests. Consistent with selector provided in the header.ascx user control - see https://git.campmon.com/Freshview/createsend.com/pull/6818/files. Used by test helper in Freshview/TestingCore#93 This change is required because Regression tests are failing for lists and subscribers when the Feature Flag ManageSubscribersPageUsingFrontEndDeploy is turned on. The reason is that the new page uses the React CmHeader which does not have the same DOM header classes.

#### 7.5.0 (15 May 2020)
* Add: Feature to manage z-index dynamically internally in the Cm-Header. This will now elevate the cm-header to z-index 10 while any menu is open, and 2 when it is not.

#### 7.4.6 (31 Mar 2020)
* Fix: Recent Safari issue with a client unable to view Insights, we made the header data provider trigger that the navigation had loaded if it ran into a problem inside of the IndexedDb promise.

#### 7.4.0 (26 Nov 2019)
* Add: keyboard controls to avatar menu

#### 7.3.3 (4 Nov 2019)
* Fix: Refactor NotificationInboxProvider into HeaderDataProvider

#### 7.3.2 (1 Nov 2019)
* Fix: Update actioned notification state pt. 2

#### 7.3.1 (31 Oct 2019)
* Fix: Update actioned notification state

#### 7.3.0 (29 Oct 2019)
* Add: NotificationInboxProvider to call the account notification endpoint

#### 7.2.2 (23 Oct 2019)
* Fix: Add defensive styling for monolith (rem to px)

#### 7.2.0 (23 Oct 2019)
* Add: NotificationInbox as a component for new account notifications

#### 7.0.7 (8 Oct 2019)
* Fix: Add `z-index` to header.

#### 5.1.0 (27 Mar 2019)
* Change: the ordering of IDB persist state to ensure that it has access to the header client data.
* Add: onHeaderDataError which will trigger for any non 404 errors.
* Change: classnames to fit a `cmds` name-space.

#### 5.0.8 (20 Mar 2019)
* Fix: Make the dark background detection match the monolith
* Change: adjust the error callback to handle 404 differently for microservices and allow you to set custom behaviour (such as redirects) on other error codes.

#### 5.0.2 (26 Jan 2019)
* Change: move dependencies for @cm-utils to peer dependencies

#### 5.0.0 (18 Jan 2019)
* Change: Rewrite component in Typescript with Type definitions.

#### 4.3.0
* Add: HeaderDataProvider now has an onError hook
* Add: HeaderDataProvider now loads its initial state into IDB, then rehydrates

#### 4.2.0
* Add: HeaderDataProvider fetch helper

#### 4.1.0
* Add: ChromeOptions to permissions to cater for API users

#### 4.0.0
* Add: the ability for Cm-Header to take theme as a property
* Change: Cm-header's default colour scheme and theme to be `purple`

#### 3.0.0
* Change: refactor and alter `cmHeader` to work with `preact-compat` and be interoperable between `React` and `Preact`.

#### 1.0.0

* 🎉 Initial Release
