#### 9.1.0 (14 Aug 2024)
* Add: `$cmds-g-animation-reveal` to calendar picker popup.

#### 9.0.0 (13 Aug 2024)
* Update: box shadow to point to `--cmds-g-shadow-level-popup`.

#### 8.0.0 (12 Aug 2024)
* Change: Multiple updates to better support theming.
* Change: Calendar to use `--cmds-g-color-background-popup`.
* Change: Popup background to `--cmds-g-color-background-popup`.
* Change: Popup border to `--cmds-g-color-border-primary`.
* Change: CalendarPicker input to follow all form custom props (see `<Input />`).


#### 7.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 6.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 6.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 5.0.0 (12 Oct 2023)
* Update primary text color from `#434d5d` to `#2a2941`.

#### 4.3.0 (7 Sep 2023)
* Add: ability to hide next and previous month arrows.

#### 4.2.0 (22 Jun 2023)
* Add: ability to pass in a custom format instead of just iso strings.

#### 4.1.0 (20 Jun 2023)
* Add: `isClearable` option to hide the clear button. Defaults to `false`.

#### 4.0.5 (20 Jun 2023)
* Fix: situation where multiple `<CalendarPicker>` was too aggressive in stealing focus from an input for keyboard calendar controls.

#### 4.0.4 (20 Jun 2023)
* Fix: add in border color change on `isInvalid` being true.

#### 4.0.3 (15 Jun 2023)
* Fix: text zoom on calendar

#### 4.0.2 (14 Jun 2023)
* Fix: Input border color to match other form components.
* Fix: Only show FormHint when there is an error message to display.

#### 4.0.1 (30 May 2023)
* Fix: `<CalendarPicker>` keyboard selection is now more specific and will handle if more than one `<Calendar />` is present on the page.

#### 4.0.0 (22 May 2023)
* Add: `<CalendarPicker>` to provide a version of the `<Calendar>` that comes with an input and popup.
* Add: viewport detection logic for all directions.
* Change: Focus states to be more prominent.
* Change: when down arrow is pressed, seek the first active date.

#### 3.0.1 (15 May 2023)
* Fix: Calendar will now no longer steal focus from an input when the date changes. 

#### 3.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 2.1.6 (2 Aug 2022)
* Fix: Reduce opacity of disabled dates for greater contrast between selectable and disabled dates.

#### 2.1.2 (9 March 2022)
* Fix: bug where disabled dates did not have styling

#### 2.1.1 (7 May 2021)
* Fix: bug where setting the date outside of the calendar wouldn't update the keyboard selected date to the newly selected date.

#### 2.1.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 2.0.1 (21 Feb 2021)
* Fix: `multi-date` calendar now properly changes its visible calendar when `startDate` month or year changes.

#### 2.0.0 (21 Feb 2021)
* Change: separate types for `multi-date` and `single-date`.

#### 1.0.0 (21 Feb 2021)
* Change: update `forwardRef` types.

#### 0.5.0 (18 Jan 2021)
* Add: Calendar ability to navigate to a new month if provided a new date externally.

#### 0.4.10 (3 Nov 2020)
* Fix: Focus selected states for multi/single Calendar.

#### 0.4.9 (29 Oct 2020)
* Change: revise behaviour for keyboard on the Calendar grid.

#### 0.4.8 (27 Oct 2020)
* Fix: focus state for navigation arrows.

#### 0.4.7 (27 Oct 2020)
* Fix: issue where any key could navigate to the calendar grid from navigation arrows.

#### 0.4.5 (27 Oct 2020)
* Fix: Make it so you can keyboard navigate to the first day of the month, by pressing the arrow down, if you are focusing the navigation arrows.

#### 0.4.4 (27 Oct 2020)
* Fix: Bug causing keyboard to stop working when `isSiblingMonthsVisible` was set to true.

#### 0.4.3 (27 Oct 2020)
* Change: re-enable focus on arrow buttons and main Calendar.

#### 0.4.2 
* Fix: Add type="button" to calendar buttons.

#### 0.4.1 
* Fix: non visible months affecting actual visible months height.

#### 0.4.0 
* Add: `border-radius` to calendar so it more easily fits within an `InlineDialog`.
* Add: `isSiblingMonthsVisible` allows the Calendar to show but disable adjacent month days.

#### 0.3.0
* Add: function based disabling with property `disabledDatesBy`
* Add: `PageUp` and `PageDown` support.
* Change: the way in which focus works on disabled days. You can now focus them, but not select them.

#### 0.2.6
* Fix: ref now works as intended.

#### 0.2.5 
* Add: CSS Custom properties generated out of Sass variables.

#### 0.2.4 
* Fix: Awkward arrow icon being off aligned

#### 0.2.3
* Fix: Change export to fix for CMDS documentation not understanding the component

#### 0.2.2
* Change: Change Calendar to be wrapped with `forwardRef` and provide ref. 

#### 0.2.0
* Add: Multi date calendar

#### 0.1.5 
* Fix: Calendar selected and calendar keyboard highlighted were reversed.

#### 0.1.4
* Fix: Bug that would have made it impossible to host more than one calendar on a page (a bad query selection)

#### 0.1.3
* Fix: Properly disabled buttons when they are disabled (no hover)

#### 0.1.2 
* Fix: issue where keyboard could try and focus an invalid date

#### 0.1.1 
* Fix: internal type 'any' to a reasonable date type

#### 0.1.0

* 🎉 Initial Beta Release
