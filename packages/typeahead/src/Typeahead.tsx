import React from 'react';
import classNames from 'classnames';
import Select, {
    ActionMeta,
    InputActionMeta,
    Props,
    SingleValue,
    MultiValue,
    Options,
    GetOptionLabel,
    OnChangeValue,
    SelectComponentsConfig,
} from 'react-select';

import CreatableSelect from 'react-select/creatable';
import {FormHint} from '@cmds/form-hint';
import './Typeahead.scss';

type StyleObject = {
    [key: string]: any;
}

export type OptionTypeBase = {
   label: string;
   value: string;
}

export type MultiValueType = MultiValue<OptionTypeBase>;

export type SingleValueType = SingleValue<OptionTypeBase>;

export interface TypeaheadProps extends Props {
    /**
     * Allows you to add a component or element that appears to the right of the Typeahead.
     */
    connectRight?: React.ReactNode;
    /**
     * Customizable react-select components
     */
    components?: SelectComponentsConfig<any, any, any>;
    /**
     * Allows you to add descriptive text below the Typeahead.
     */
    description?: React.ReactNode;
    /** Sets the error message, dependant on `isInvalid`. */
    errorMessage?: string;
    /** Gets the label for the "create new ..." option in the menu */
    formatCreateLabel?: (labelValue: string | OptionTypeBase) => string | OptionTypeBase;
    /** Resolves option data to a string to be displayed as the label by components */
    getOptionLabel?: GetOptionLabel<any>;
    /** Visually hides the label. */
    hideLabel?: boolean;
    /** A unique identifier for the component. Adds a qa hook and attaches the label to the input. */
    id: string;
    /** Provides a label for the component. Hide with `hideLabel`. */
    label: string;
    /** Signals that the component is disabled. */
    isDisabled?: boolean;
    /** Signals that the component is in an invalid state. */
    isInvalid?: boolean;
    /** Set text to the input field. */
    inputValue?: string;
    /** Add prefix text inside the input field. */
    prefixText?: string;
    /**
     * Custom method to filter whether an option should be displayed in the menu.
     */
    filterOption?: (option: string, value: string) => boolean;
    /** Allows for options to be created on the fly. */
    isCreateable?: boolean;
    /**
     * Signals if the component allows multiple values to be selected.
     */
    isMulti?: boolean;
    /** 🚀 validation 🚀 */
    isValidNewOption?: (value: string) => boolean;
    /** Text to display when there are no options. */
    noOptionsMessage?: (obj: {inputValue: string}) => string | null;
    /** Handle blur events on the control. */
    onBlur?: (event: React.FocusEvent<HTMLElement>) => void;
    /** Handle change event on the control */
    onChange?: (newValue: OnChangeValue<any, boolean>, actionMeta: ActionMeta<any>) => void;
    /** Handle focus events on the control. */
    onFocus?: (event?: React.FocusEvent<HTMLElement>) => void;
    /** Handle change events on the input field. */
    onInputChange?: (newValue: string, actionMeta?: InputActionMeta) => void;
    /** Handle key down events on the select. */
    onKeyDown?: (event: React.KeyboardEvent) => void;
    /** Handle the menu opening. */
    onMenuOpen?: () => void;
    /** Handle the menu closing. */
    onMenuClose?: () => void;
    /**
     * Placeholder text for the component.
     */
    placeholder?: string;
    /** Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook. */
    qaOverride?: string;
    /** An array of options supplied to the Typeahead. */
    options?: Options<any>;
    /** An array of custom styles supplied to the Typeahead. */
    styles?: StyleObject;
    /** Controlled way of setting what is selected in the Typeahead. */
    value?: SingleValueType | MultiValueType;
    /** Uncontrolled way of setting what is selected in the Typeahead. */
    defaultValue?: SingleValueType | MultiValueType;
}

/**
 * A typeahead component that is used to filter a particular data set where multiple options can be selected.
 */
const Typeahead = ({
    connectRight,
    description,
    errorMessage,
    id,
    hideLabel,
    label,
    isDisabled,
    isInvalid,
    onChange,
    noOptionsMessage = () => 'No options',
    prefixText = '',
    qaOverride,
    getOptionLabel,
    styles,
    ...reactSelectProps
}: TypeaheadProps) => {
    const {
        isCreateable,
        blurInputOnSelect = true,
        closeMenuOnSelect = true,
        components,
        hideSelectedOptions = false,
    } = reactSelectProps;

    const prefixTextStyles = (prefix?: string) => {
        return prefix === '' ? {} : {
            alignItems: 'center',
            display: 'flex',

            ':before': {
                content: `"${prefix}"`,
                display: 'block',
                marginRight: 8,
            },
        }
    };

    const presetStyles = {
        input: (typeaheadStyles: StyleObject) => ({...typeaheadStyles, ...prefixTextStyles(prefixText)}),
        placeholder: (typeaheadStyles: StyleObject) => ({...typeaheadStyles, ...prefixTextStyles(prefixText)}),
        singleValue: (typeaheadStyles: StyleObject) => ({...typeaheadStyles, ...prefixTextStyles(prefixText)}),
        ...styles,
    };

    const selectStyles = presetStyles;

    /**
     * The type definition doesn't seem to recognize createable select here
     */
    const {
        createOptionPosition = 'first',
        formatCreateLabel = (labelValue: string) => `Use ${labelValue}`,
    } = reactSelectProps as any;

    const renderSelect = () => {
        return (
            <Select
                {...reactSelectProps}
                onChange={onChange}
                hideSelectedOptions={hideSelectedOptions}
                closeMenuOnSelect={closeMenuOnSelect}
                className={classNames({
                    'cmds-typeahead__select': true,
                    'is-invalid': isInvalid,
                    'is-disabled': isDisabled,
                })}
                getOptionLabel={getOptionLabel}
                classNamePrefix="cmds-typeahead"
                components={components}
                isDisabled={isDisabled}
                instanceId={id}
                noOptionsMessage={noOptionsMessage}
                styles={selectStyles as StyleObject}
            />
        );
    };

    const renderCreatableSelect = () => {
        return (
            <CreatableSelect
                {...reactSelectProps}
                onChange={onChange}
                blurInputOnSelect={blurInputOnSelect}
                className={classNames({
                    'cmds-typeahead__select': true,
                    'cmds-typeahead--creatable': true,
                    'is-invalid': isInvalid,
                    'is-disabled': isDisabled,
                })}
                classNamePrefix="cmds-typeahead"
                createOptionPosition={createOptionPosition}
                components={components}
                formatCreateLabel={formatCreateLabel}
                getOptionLabel={getOptionLabel}
                isDisabled={isDisabled}
                instanceId={id}
                noOptionsMessage={noOptionsMessage}
                styles={selectStyles as StyleObject}
            />
        );
    };

    return (
        <div
            className={classNames({
                'cmds-typeahead': true,
                [`qa-typeahead-${id}`]: id && !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
            })}>
            <label
                className={classNames({
                    'cmds-g-visuallyhidden': hideLabel,
                    'cmds-label': true,
                })}
                htmlFor={`react-select-${id}-input`}>
                {label}
            </label>
            <div className={classNames({'cmds-typeahead__connect-right': connectRight})}>
                {isCreateable ? renderCreatableSelect() : renderSelect()}
                {connectRight}
            </div>
            {Boolean(description || isInvalid) &&
                <FormHint
                    block={true}
                    errorMessage={errorMessage}
                    id={`${id}-hint`}
                    isInvalid={isInvalid}
                    description={description}
                />
            }
        </div>
    );
};

export {Typeahead};
