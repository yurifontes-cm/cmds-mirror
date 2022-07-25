import React from 'react';
import {Props as SelectProps, MenuProps as ReactSelectMenuProps, ValueContainerProps as ReactSelectValueContainerProps} from 'react-select';
/**
 * Types extracted from React-select 3.x
 */

 export type OptionTypeBase = {
  [key: string]: any;
}

export interface MenuProps<T, U> extends ReactSelectMenuProps {}

export interface ValueContainerProps<T, U> extends ReactSelectValueContainerProps {}

export type OptionsType<OptionType extends OptionTypeBase> = ReadonlyArray<OptionType>;

export type ValueType<OptionType extends OptionTypeBase, IsMulti extends boolean> = (IsMulti extends true ? OptionsType<OptionType> : OptionType) | null | undefined;

export interface GroupType<OptionType extends OptionTypeBase> {
    options: OptionsType<OptionType>;
    [key: string]: any;
}

export type GroupedOptionsType<OptionType extends OptionTypeBase> = ReadonlyArray<GroupType<OptionType>>;

export type ActionTypes =
  | 'select-option'
  | 'deselect-option'
  | 'remove-value'
  | 'pop-value'
  | 'set-value'
  | 'clear'
  | 'create-option';

export interface ActionMeta<OptionType extends OptionTypeBase> {
  action: ActionTypes;
  name?: string;
  option?: OptionType;
  removedValue?: OptionType;
}

export type InputActionTypes =
  | 'set-value'
  | 'input-change'
  | 'input-blur'
  | 'menu-close';

export interface InputActionMeta {
  action: InputActionTypes;
}


export type ClassNameList = string[];
export type ClassNamesState = { [key: string]: boolean } | undefined;

export type LegacyValueContainerProps<OptionType extends OptionTypeBase, IsMulti extends boolean> = CommonProps<OptionType, IsMulti> & {
    /** Set when the value container should hold multiple values */
    isMulti: boolean,
    /** Whether the value container currently holds a value. */
    hasValue: boolean,
    /** The children to be rendered. */
    children: React.ReactNode,
  };

  export interface CommonProps<OptionType extends OptionTypeBase, IsMulti extends boolean> {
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

export type InnerRef = React.Ref<any>;
