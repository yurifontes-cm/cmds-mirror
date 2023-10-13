#### 8.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 7.0.3 (22 Mar 2022)
* Fix: Make `isEmpty` property optional.

#### 7.0.0 (15 Dec 2021)
* Change: Update component to function component.
* Add: `indicatorColor` for an indicator next to the component. Will not display if not supplied.
* Change: Rename `label` property to `title`.
* Change: Rename `supplementaryText` to `description` and allow it to accept ReactNode.
* Remove: `isValuePercentage` as this is now deprecated. Percentage symbols can be added when using the component.
* Change: `value` from number to string type. Formatting for numbers should now be handled in the implementation of the component, and
will no longer be handled automatically.

#### 6.0.0 (26 Oct 2020)
* Remove: `labelDescription` as this is now deprecated. Use `label` instead.
* Change: Allow `label` to accept ReactNode. Tooltips previously automatically added via `labelDescription` can now be added here.
* Remove: `supplementaryLabel` and `supplementaryValue` as these are now deprecated. Use `supplementaryText` for both values instead.

#### 5.1.0 (8 Jul 2020)
* Add: Css Custom properties.

#### 5.0.0 (28 Oct 2019)

* Change: Remove className property

#### 4.0.0 (1 Jul 2019)

* Add: `connectRight` prop to add a Status badge that appears to the right of `value`.

#### 3.0.0 (18 Jan 2019)

* Change: Rewrite component in Typescript with Type definitions.

#### 2.1.0 (30 Nov 2018)

* Add `isEmpty` property for empty state.
* Add `id` property.

#### 2.0.0

* Change: remove CMDS dependencies and include as peer dependency only

#### 1.2.0 (8 Aug 2018)

* Add new `neutral` value for `statusBadgeResult` property.
* Add new `empty` value for `statusBadgeStatus` property.

#### 1.1.0 (7 Aug 2018)

* Update component to be compatible with latest version of dependencies.

#### 1.0.0 (12 Jun 2018)

* 🎉 Initial Release
