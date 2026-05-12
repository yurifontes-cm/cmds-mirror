#### 9.0.0 (12 May 2026)
* Breaking: swap date-fns for luxon. Consumers must have `luxon` (^3) available instead of `date-fns`.

#### 8.0.0 (14 Aug 2024)
* Change: add some minor theming variables.

#### 7.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 6.0.0 (27 Dec 2023)
* Change: Replace Button with IconButton component for clear button.

#### 5.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 5.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 4.0.0 (18 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.
* Fix: type error internally with dateinput.

#### 3.0.1 (15 Jun 2023)
* Fix: issue with text zoom breaking datepicker calendar.

#### 3.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 2.10.0 (16 Aug 2022)
* Add: internal viewport detection to `Datepicker` so when it is near the bottom edge of the screen it will open upward. If there is no space top or bottom, it will open downward.

#### 2.9.0 (15 Aug 2022)
* Add: `onOpen` and `onClose` callbacks to track the `Datepicker` opening and closing.

#### 2.8.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 2.7.0 (1 Feb 2020)
* Add: onInputChange to be able to track changes on the date input for better validation

#### 2.6.0 (14 Aug 2020)
* Add: onKeyChange event to allow for custom actions to happen on keys being pressed while the datepicker is open

#### 2.5.0 (8 Jul 2020)
* Add: Css custom properties

#### 2.4.5 (2 July 2020)
* Fix: Horizontal alignment of arrows caused by the fix of the vertical alignment.

#### 2.4.2 (23 Jun 2020)
* Fix: Navigation Arrow alignment issue.

#### 2.4.1 (1 Apr 2020)
* Increase the z-index to 7 to place the calendar above the sticky header.

#### 2.4.0 (26 Mar 2020)
* Fix `disableDates` not working on Safari and IE11 due to the format of js Date.

#### 2.3.2 (23 Mar 2020)
* Fix "Out of range" date issue which shouldn't be selectable when interacting with keyboard.

#### 2.3.1 (20 Mar 2020)
* Provide new `errorCode: empty`.

#### 2.3.0 (19 Mar 2020)
* Disables returning data onChange.
* Validate the input value less than 9 chars.

#### 2.2.0 (16 Mar 2020)
* Providing an errorCode in the returned data so consumers can provide custom error messages.
* qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 2.1.6 (3 Mar 2020)
* Update the month negative one for the js date format in alternate constructor.

#### 2.1.5 (2 Mar 2020)
* Change the js date format to alternate constructor.

#### 2.1.4 (28 Feb 2020)
* Prevent the scrolling when navigating with arrow buttons.

#### 2.1.3 (28 Feb 2020)
* Update the styles of the date state (e.g., selected, hover).

#### 2.1.2 (25 Feb 2020)
* Update to CMDS namespacing.

#### 2.1.1 (21 Feb 2020)
* Return `Invalid date` for all `jsDate` of the empty date

#### 2.1.0 (20 Feb 2020)
* Hide the clear button when the input field is empty
* Change the color of the clear button
* Fix the issue with the entire screen scrolling when interacting with keyboard arrow keys inside the calendar
* Fix issues with the clear button in the input field
* Return the callbank when entering the value with keyboard

#### 2.0.0 (17 Feb 2020)
* Add a new optional prop, `hideLabel`, to hide the label which is following the patter of `<Input>`

#### 1.2.2 (17 Feb 2020)
* Fix the incorrect clear button position when there is no label
* Remove the spacing inside the clear icon

#### 1.2.1 (13 Feb 2020)
* Enable TS and fix TS issues
* Set different id for ReactClickOutside to properly close the calendar when given same date for the single ranged calednar

#### 1.2.0 (12 Feb 2020)
* Add new prop, `disableDates`, to disable dates for selection

#### 1.1.0 (7 Feb 2020)
* Add clear button and return blank date data
* Return blank date data on blur or press Enter key after manually removing the date in the input field

#### 🚀 1.0.0 (5 Feb 2020)
* Add new values (isDateValid, jsDate) to returned obj
* Allow `/` along with `-` for the date separator
* Fix the default value formatting by adding the leading zero
* Refactor and add TS

#### 0.2.3 (31 Jan 2020)
* Add the API descriptions

#### 0.2.0 (24 Jan 2020)
* Fix all the issues

#### 0.0.1 (7 Nov 2019)
* 🎉 Initial Beta Release
