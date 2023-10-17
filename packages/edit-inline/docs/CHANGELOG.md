#### 13.0.0 (17 Oct 2023)
* Change: restore old interface to `8.x` to prepare the component for its exit from CMDS.

#### 12.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 11.1.0 (25 Aug 2023)
* Add: state based qa hooks.

#### 11.0.0 (26 Sep 2022)
* Remove: `version` property.

#### 10.1.0 (11 Apr 2022)
* Add: `onExit` prop to be called when exiting the editable state via either mouse or keyboard. Will also apply to the “Cancel” action in the `confirm` type.

#### 10.0.1 (23 Apr 2021)
* Fix: Make it so `EditInline` is less sensitive to layouts it lives in when it opens, making it so it doesn't shift vertically when it opens.

#### 10.0.0 (21 Apr 2021)
* Change: if `buttonText` is not supplied, the button to open the `EditInline` component won't appear. You can still click on the text to open the editable mode.

#### 9.1.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 9.0.0 (19 Apr 2021)
* Change: General overhaul of component
* Remove: `children`, `isControlledOpen`, `onCommitChange`, `onEditableChange`, `editButtonText`, `onChange` props
* Change: `ariaLabel` replaces `label`
* Change: `onSave` replaces `onChange`
* Add: `type` this enables two types of `EditInline` one with confirm save behaviour with a temporary value that triggers `onSave` when the save button has been pressed, one that triggers `onSave` on every key stroke.
* Add: `onTempChange` to track unsaved changes on the input, added for the purpose of inline validation.

#### 8.2.0 (16 Apr 2021)
* Add: `isControlledOpen` a way to manually control the open/close of the input's edit mode.
* Add: `onCommitChange` hook to fire when an escape key or enter key is pressed.

#### 8.1.0 (8 Jul 2020)
* Add: Css Custom properties.

#### 8.0.0 (28 Oct 2019)

* Change: Remove className property.

#### 7.1.0 (29 May 2019)

* Add: the ability to cancel the inline edit value you just typed

#### 7.0.0 (28 May 2019)

* Change: Interface of EditInline is simplified and managed mainly inside the component and now emits its changes via `onEditableChange` hook.

#### 6.0.0 (18 Jan 2019)

* Change: Rewrite component in Typescript with Type definitions.

#### 5.1.0 (12 Dec 2018)

* Update: `id` property to be required.

#### 5.0.0

* Change: component to be entirely props based, accept a child component
* Change: Full control given to parent, as though this is just a normal input
* Change: Parent can control its non editable/editable state

#### 4.0.0

* Change: all CMDS dependencies to peer dependencies to prevent CSS overlap

#### 3.2.0

* Add qa hook by default
* Add className extension at the top level of the component

#### 3.1.0

* Update `minWidth` property from `number` to `string`.

#### 2.0.0

* Switch dependency `@cmds/click-outside` to `@cm-utils/react-click-outside`

#### 1.0.0

Initial release
