import React from 'react';
import {Props as SelectProps,
  MenuProps as ReactSelectMenuProps,
  ValueContainerProps as ReactSelectValueContainerProps,
  CommonProps as ReactSelectCommonProps,
  GroupProps as ReactSelectGroupProps,
  InputAction as ReactSelectInputAction,
  InputActionMeta as ReactSelectInputActionMeta,
ActionMeta as ReactSelectActionMetaProps} from 'react-select';


/* Latest version React select Props, made a little looser for compatibility */

export interface MenuProps<T, U> extends ReactSelectMenuProps {}

export interface ValueContainerProps<T, U> extends ReactSelectValueContainerProps {}

export interface CommonProps extends ReactSelectCommonProps<any, any, any> {}

/* New version of GroupType */
export interface GroupProps extends ReactSelectGroupProps<any, any> {}

export type ActionMeta = ReactSelectActionMetaProps<any>;

export type InputAction = ReactSelectInputAction;

export interface InputActionMeta extends ReactSelectInputActionMeta {}

/**
 * Types extracted from React-select 3.x: OptionTypeBase, OptionsType, ValueType, GroupType, GroupedOptionsType
 */

 export type OptionTypeBase = {
  [key: string]: any;
}

export type OptionsType<OptionType extends OptionTypeBase> = ReadonlyArray<OptionType>;

export type ValueType<OptionType extends OptionTypeBase, IsMulti extends boolean> = (IsMulti extends true ? OptionsType<OptionType> : OptionType) | null | undefined;

export interface GroupType<OptionType extends OptionTypeBase> {
    options: OptionsType<OptionType>;
    [key: string]: any;
}

export type GroupedOptionsType<OptionType extends OptionTypeBase> = ReadonlyArray<GroupType<OptionType>>;

type ActionTypes =
  | 'select-option'
  | 'deselect-option'
  | 'remove-value'
  | 'pop-value'
  | 'set-value'
  | 'clear'
  | 'create-option';

export interface LegacyActionMeta<OptionType extends OptionTypeBase> {
  action: ActionTypes;
  name?: string;
  option?: OptionType;
  removedValue?: OptionType;
}

type LegacyInputActionTypes =
  | 'set-value'
  | 'input-change'
  | 'input-blur'
  | 'menu-close';

export interface LegacyInputActionMeta {
  action: LegacyInputActionTypes;
}

type ClassNamesState = { [key: string]: boolean } | undefined;

// deprecated
export type LegacyValueContainerProps<OptionType extends OptionTypeBase, IsMulti extends boolean> = LegacyCommonProps<OptionType, IsMulti> & {
    /** Set when the value container should hold multiple values */
    isMulti: boolean,
    /** Whether the value container currently holds a value. */
    hasValue: boolean,
    /** The children to be rendered. */
    children: React.ReactNode,
  };

// deprecated
export interface LegacyCommonProps<OptionType extends OptionTypeBase, IsMulti extends boolean> {
    clearValue: () => void;
    className?: string;
    cx: (state: ClassNamesState | undefined, className: string | undefined) => string;
    /*
      Get the styles of a particular part of the select. Pass in the name of the
      property as the first argument, and the current props as the second argument.
      See the `styles` object for the properties available.
    */
    getStyles: (name: string, props: any) => {};
    getValue: () => OptionsType<OptionType>;
    hasValue: boolean;
    isMulti: boolean;
    options: OptionsType<OptionType>;
    selectOption: (option: OptionType) => void;
    selectProps: SelectProps<OptionType>;
    setValue: (value: ValueType<OptionType, IsMulti>, action: ActionTypes) => void;
}
