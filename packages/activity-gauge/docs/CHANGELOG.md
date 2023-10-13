#### 7.0.0 (12 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 6.0.1 (16 Jun 2023)
* Fix: Make activity gauge handle text scaling better.

#### 6.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 5.1.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 5.0.0 (26 Oct 2020)
* Change: Remove `value`, `valuePercentage`, `comparisonPercentage`, and `comparisonValue` as these are now deprecated.
  Use `comparisonDataA` and `comparisonDataB` arrays with `value` and `percentage` instead.
* Change: Remove `statusBadgeResult`, `statusBadgeStatus` and `statusBadgeValue` as these are now deprecated.
  Use `statusBadgeSlot` to add a [Status badge](/#/status-badge) instead.

#### 4.2.0 (8 July 2020)
* Add: published custom properties with CSS file.

#### 4.1.0 (10 Mar 2020)
* Add: `qaOverride` prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 4.0.0 (28 Oct 2019)
* Change: Remove className prop

#### 3.0.3 (9 Jul 2019)

* Fix: Update structure of component to fix layering issue.

#### 3.0.2 (1 Jul 2019)

* Fix: Update `z-index` values so component renders correctly.

#### 3.0.0 (18 Jan 2019)

* Change: Rewrite component in Typescript with Type definitions.

#### 2.1.0 (12 Dec 2018)

* Update: `id` property to be required.

#### 2.0.0

* Breaking change: move all dependencies to be peer dependencies to prevent CSS overlap and reduce file size

#### 1.2.2 (16 Aug 2018)

* Update conditional to ignore `comparisonPercentage` if undefined, thus fixing UI.

#### 1.2.1 (15 Aug 2018)

* Fix percentage rounding for `valuePercentage`.

#### 1.2.0 (8 Aug 2018)

* Add new `neutral` value for `statusBadgeResult` property.
* Add new `empty` value for `statusBadgeStatus` property.

#### 1.1.0 (8 Aug 2018)

* Update component to be compatible with latest version of dependencies.

#### 1.0.0

* 🎉 Initial Release
