#### 3.1.0 (11 May 2023)
* Update: handle horizontal alignment based on viewport detection  

#### 3.0.0 (26 Sep 2022)
* Remove: `version` property.

### 2.10.0 (16 Aug 2022)
* Add: internal viewport detection to `Datepicker` so when it is near the bottom edge of the screen it will open upward. If there is no space top or bottom, it will open downward.

## 2.9.0 (15 Aug 2022)
* Add: `onOpen` and `onClose` callbacks to track the `Datepicker` opening and closing.

## 2.8.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

## 2.7.0 (1 Feb 2020)
- Add: onInputChange to be able to track changes on the date input for better validation 

## 2.6.0 (14 Aug 2020)
- Add: onKeyChange event to allow for custom actions to happen on keys being pressed while the datepicker is open

## 2.5.0 (8 Jul 2020)
- Add: Css custom properties

## 2.4.5 (2 July 2020) 
- Fix: Horizontal alignment of arrows caused by the fix of the vertical alignment.

## 2.4.2 (2020-06-23)
- Fix: Navigation Arrow alignment issue.

## 2.4.1 (2020-04-01)

### 💅 Enhancement

-   [#1176](https://git.campmon.com/CMDS/cmds/issues/1176) Increase the z-index to 7 to place the calendar above the sticky header. ([@ryany](https://git.campmon.com/ryany))

## 2.4.0 (2020-03-26)

### 🐛 Bug fix

-   [#1161](https://git.campmon.com/CMDS/cmds/issues/1161) Fix `disableDates` not working on Safari and IE11 due to the format of js Date. ([@ryany](https://git.campmon.com/ryany))

## 2.3.2 (2020-03-23)

### 🐛 Bug fix

-   [#1104](https://git.campmon.com/CMDS/cmds/issues/1104) Fix "Out of range" date issue which shouldn't be selectable when interacting with keyboard. ([@ryany](https://git.campmon.com/ryany))

## 2.3.1 (2020-03-20)

### 💅 Enhancement

-   [#1143](https://git.campmon.com/CMDS/cmds/issues/1143) Provide new `errorCode: empty`. ([@ryany](https://git.campmon.com/ryany))

## 2.3.0 (2020-03-19)

### 🐛 Bug fix

-   [#1134](https://git.campmon.com/CMDS/cmds/issues/1134) Disables returning data onChange. ([@ryany](https://git.campmon.com/ryany))
-   [#1134](https://git.campmon.com/CMDS/cmds/issues/1134) Validate the input value less than 9 chars. ([@ryany](https://git.campmon.com/ryany))

## 2.2.0 (2020-03-16)

### 💅 Enhancement

-   [#991](https://git.campmon.com/CMDS/cmds/issues/991) Providing an errorCode in the returned data so consumers can provide custom error messages. ([@ryany](https://git.campmon.com/ryany))

-   qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

## 2.1.6 (2020-03-03)

### 🐛 Bug fix

-   [#1099](https://git.campmon.com/CMDS/cmds/issues/1099) Update the month negative one for the js date format in alternate constructor. ([@ryany](https://git.campmon.com/ryany))

## 2.1.5 (2020-03-02)

### 🐛 Bug fix

-   [#1097](https://git.campmon.com/CMDS/cmds/issues/1097) Change the js date format to alternate constructor. ([@ryany](https://git.campmon.com/ryany))

## 2.1.4 (2020-02-28)

### 🐛 Bug fix

-   [#1091](https://git.campmon.com/CMDS/cmds/issues/1091) Prevent the scrolling when navigating with arrow buttons. ([@ryany](https://git.campmon.com/ryany))

## 2.1.3 (2020-02-28)

### 🐛 Bug fix

-   [#1094](https://git.campmon.com/CMDS/cmds/issues/1094) Update the styles of the date state (e.g., selected, hover). ([@ryany](https://git.campmon.com/ryany))

## 2.1.2 (2020-02-25)

### 🐛 Bug fix

-   [#1060](https://git.campmon.com/CMDS/cmds/issues/1060) Update to CMDS namespacing. ([@ryany](https://git.campmon.com/ryany))

## 2.1.1 (2020-02-21)

### 🐛 Bug fix

-   [#1050](https://git.campmon.com/CMDS/cmds/issues/1050) Return `Invalid date` for all `jsDate` of the empty date ([@ryany](https://git.campmon.com/ryany))

## 2.1.0 (2020-02-20)

### 💅 Enhancement

-   [#1045](https://git.campmon.com/CMDS/cmds/issues/1045) Hide the clear button when the input field is empty ([@ryany](https://git.campmon.com/ryany))

-   [#1036](https://git.campmon.com/CMDS/cmds/issues/1036) Change the color of the clear button ([@ryany](https://git.campmon.com/ryany))

### 🐛 Bug fix

-   [#1043](https://git.campmon.com/CMDS/cmds/issues/1043) Fix the issue with the entire screen scrolling when interacting with keyboard arrow keys inside the calendar ([@ryany](https://git.campmon.com/ryany))

-   [#1036](https://git.campmon.com/CMDS/cmds/issues/1036) Fix issues with the clear button in the input field ([@ryany](https://git.campmon.com/ryany))

-   [#1036](https://git.campmon.com/CMDS/cmds/issues/1036) Return the callbank when entering the value with keyboard ([@ryany](https://git.campmon.com/ryany))

## 2.0.0 (2020-02-17)

### 💅 Enhancement

-   [#1034](https://git.campmon.com/CMDS/cmds/issues/1034) Add a new optional prop, `hideLabel`, to hide the label which is following the patter of `<Input>` ([@ryany](https://git.campmon.com/ryany))

## 1.2.2 (2020-02-17)

### 🐛 Bug fix

-   [#1032](https://git.campmon.com/CMDS/cmds/issues/1032) Fix the incorrect clear button position when there is no label ([@ryany](https://git.campmon.com/ryany))
-   [#1028](https://git.campmon.com/CMDS/cmds/issues/1028) Remove the spacing inside the clear icon ([@ryany](https://git.campmon.com/ryany))

## 1.2.1 (2020-02-13)

### 🐛 Bug fix

-   [#1024](https://git.campmon.com/CMDS/cmds/issues/1024) Enable TS and fix TS issues ([@ryany](https://git.campmon.com/ryany))
-   [#1027](https://git.campmon.com/CMDS/cmds/issues/1027) Set different id for ReactClickOutside to properly close the calendar when given same date for the single ranged calednar ([@ryany](https://git.campmon.com/ryany))

## 1.2.0 (2020-02-12)

### 💅 Enhancement

-   [#936](https://git.campmon.com/CMDS/cmds/issues/936) Add new prop, `disableDates`, to disable dates for selection ([@ryany](https://git.campmon.com/ryany))

## 1.1.0 (2020-02-07)

### 💅 Enhancement

-   [#987](https://git.campmon.com/CMDS/cmds/issues/987) Add clear button and return blank date data ([@ryany](https://git.campmon.com/ryany))

-   [#987](https://git.campmon.com/CMDS/cmds/issues/987) Return blank date data on blur or press Enter key after manually removing the date in the input field ([@ryany](https://git.campmon.com/ryany))

## 🚀 1.0.0 (2020-02-05)

### 💅 Enhancement

-   [#985](https://git.campmon.com/CMDS/cmds/issues/985) Add new values (isDateValid, jsDate) to returned obj ([@ryany](https://git.campmon.com/ryany))
-   [#988](https://git.campmon.com/CMDS/cmds/issues/988) Allow `/` along with `-` for the date separator ([@ryany](https://git.campmon.com/ryany))

### 🐛 Bug fix

-   [#986](https://git.campmon.com/CMDS/cmds/issues/986) Fix the default value formatting by adding the leading zero ([@ryany](https://git.campmon.com/ryany))

### 🏠 Internal

-   [#961](https://git.campmon.com/CMDS/cmds/issues/961) Refactor and add TS ([@ryany](https://git.campmon.com/ryany))

## 0.2.3 (2020-01-31)

### 🏠 Internal

-   Add the API descriptions

## 0.2.0 (2020-01-24)

### 🏠 Internal

-   Fix all the issues

## 0.0.1 (2019-11-07)

🎉 Initial Beta Release
