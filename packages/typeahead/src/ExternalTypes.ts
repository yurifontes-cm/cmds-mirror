import React from 'react';
import {Props as SelectProps} from 'react-select';
/**
 * Types extracted from React-select 3.x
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

export type ValueContainerProps<OptionType extends OptionTypeBase, IsMulti extends boolean> = CommonProps<OptionType, IsMulti> & {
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

export interface MenuState { placement: 'bottom' | 'top' | null; maxHeight: number; }

export type InnerRef = React.Ref<any>;

export type MenuPlacement = 'auto' | 'bottom' | 'top';

export type MenuPosition = 'absolute' | 'fixed';


export interface ThemeSpacing {
  baseUnit: number;
  controlHeight: number;
  menuGutter: number;
}

export interface Theme {
  borderRadius: number;
  colors: { [key: string]: string };
  spacing: ThemeSpacing;
}

export type MenuProps<OptionType extends OptionTypeBase, IsMulti extends boolean> = CommonProps<OptionType, IsMulti> & {
    /** The children to be rendered. */
    children: React.ReactElement,
    /** Callback to update the portal after possible flip. */
    getPortalPlacement: (state: MenuState) => void,
    /** Props to be passed to the menu wrapper. */
    innerProps: object,
    /** Reference to the internal element, consumed by the MenuPlacer component */
    innerRef: InnerRef,
    /** Set the maximum height of the menu. */
    maxMenuHeight: number,
    /** Set whether the menu should be at the top, at the bottom. The auto options sets it to bottom. */
    menuPlacement: MenuPlacement,
    /* The CSS position value of the menu, when "fixed" extra layout management is required */
    menuPosition: MenuPosition,
    /** Set the minimum height of the menu. */
    minMenuHeight: number,
    /** Set whether the page should scroll to show the menu. */
    menuShouldScrollIntoView: boolean,
    isRtl?: boolean;
    placement?: MenuPlacement;
    theme?: Theme;
    isLoading?: boolean;
};

