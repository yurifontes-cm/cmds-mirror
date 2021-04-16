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
