#### 2.0.0 (11 Sep 2020)
* Change: `hasCloseButton: false` now no longer prevents the escape key from triggering the `onClose` function, as newer Dialogs now don't have close buttons.
* Change: The id's on Button actions has changed as this was carried over from our older Modal components, the pattern is now always `dialog-button-${id}-${index}`

#### 1.0.1 (26 Aug 2020)
* Fix: issue where click outside triggered inside.

#### 1.0.0 (19 Aug 2020)
* 🚀 First stable release.

#### 0.2.4 (13 Aug 2020)
* Remove: onCloseExclusions, recommendation is to manage this behaviour via the onClose function.

#### 0.2.3 (7 Aug 2020)
* Fix: Linting errors.

#### 0.2.2 (6 Aug 2020)
* Fix: Make all dividers available when `footerSlot` is used over `actionSlot`.

#### 0.2.1 (24 Jul 2020)
* Fix: onCloseExclusions are lower cased so that even if they're passed in as a non lower cased string, it will compare with a lower cased version of `document.activeElement.tagName` as expected.

#### 0.1.0 (8 Jul 2020)
* Add: CSS Custom properties.

#### 0.0.4 (3 Jul 2020)
* Fix: Update package.json component category.

#### 0.0.3 (3 Jul 2020)
* Change: Make `id` required.
* Fix: Export for variables file.

#### 0.0.2 (3 Jul 2020)
* Fix: Make `footerSlot` optional.

#### 0.0.1 (3 Jul 2020)
* 🧪 Experimental release.
