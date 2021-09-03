import React, {useContext} from 'react';
import classNames from 'classnames';
import Select, {
    Styles,
    FocusEventHandler,
    ActionMeta,
    MouseEventHandler,
    KeyboardEventHandler,
    ValueType,
    OptionTypeBase,
    OptionsType,
    GroupedOptionsType,
    InputActionMeta,
} from 'react-select';
import CreatableSelect from 'react-select/creatable';
import {SelectComponentsProps} from 'react-select/src/Select';
import {FormHint} from '@cmds/form-hint';
import {DarkModeContext} from '@cmds/dark-mode-provider';
import './Typeahead.scss';

export interface TypeaheadProps extends SelectComponentsProps {
    /**
     * Allows you to add a component or element that appears to the right of the Typeahead.
     */
    connectRight?: React.ReactNode | React.ReactNode[];
    /**
     * Allows you to add descriptive text below the Typeahead.
     */
    description?: React.ReactNode;
    /** Sets the error message, dependant on `isInvalid`. */
    errorMessage?: string;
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
    /** Allows for options to be created on the fly. */
    isCreateable?: boolean;
    /** validation */
    isValidNewOption?: (value: string) => boolean;
    /* Text to display when there are no options. */
    noOptionsMessage?: (obj: {inputValue: string}) => string | null;
    /* Handle blur events on the control. */
    onBlur?: (event: React.FocusEvent<HTMLElement>) => void;
    /* Handle change events on the select. */
    onChange?: (value: ValueType<OptionTypeBase>, action?: ActionMeta<OptionTypeBase>) => void;
    /* Handle focus events on the control. */
    onFocus?: (event?: React.FocusEvent<HTMLElement>) => void;
    /* Handle change events on the input field. */
    onInputChange?: (newValue: string, actionMeta?: InputActionMeta) => void;
    /* Handle key down events on the select. */
    onKeyDown?: KeyboardEventHandler;
    /* Handle the menu opening. */
    onMenuOpen?: () => void;
    /* Handle the menu closing. */
    onMenuClose?: () => void;
    /** Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook. */
    qaOverride?: string;
    /** An array of options supplied to the Typeahead. */
    options?: GroupedOptionsType<OptionTypeBase> | OptionsType<OptionTypeBase>;
    /** An array of custom styles supplied to the Typeahead. */
    styles?: object;
    /** Controlled way of setting what is selected in the Typeahead. */
    value?: ValueType<OptionTypeBase>;
    /** Uncontrolled way of setting what is selected in the Typeahead. */
    defaultValue?: ValueType<OptionTypeBase>;
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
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
    noOptionsMessage = ({inputValue: string}) => 'No options',
    prefixText = '',
    qaOverride,
    styles,
    version = 'current',
    ...reactSelectProps
}: TypeaheadProps) => {
    const {isCreateable} = reactSelectProps;
    const {theme} = useContext(DarkModeContext);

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
        input: (typeaheadStyles: Styles) => ({...typeaheadStyles, ...prefixTextStyles(prefixText)}),
        placeholder: (typeaheadStyles: Styles) => ({...typeaheadStyles, ...prefixTextStyles(prefixText)}),
        singleValue: (typeaheadStyles: Styles) => ({...typeaheadStyles, ...prefixTextStyles(prefixText)}),
        ...styles,
    };

    const selectStyles = presetStyles;

    const {
        createOptionPosition = 'first',
        components,
        onSelectResetsInput = false,
        hideSelectedOptions = false,
        closeMenuOnSelect = true,
        blurInputOnSelect = true,
        formatCreateLabel = (labelValue: string) => `Use ${labelValue}`,
    } = reactSelectProps;

    const renderSelect = () => {
        return (
            <Select
                {...reactSelectProps}
                onSelectResetsInput={onSelectResetsInput}
                hideSelectedOptions={hideSelectedOptions}
                closeMenuOnSelect={closeMenuOnSelect}
                className={classNames({
                    'cmds-typeahead__select': true,
                    'is-invalid': isInvalid,
                })}
                classNamePrefix="cmds-typeahead"
                components={components}
                isDisabled={isDisabled}
                instanceId={id}
                noOptionsMessage={noOptionsMessage}
                styles={selectStyles as Partial<Styles>}
            />
        );
    };

    const renderCreatableSelect = () => {
        return (
            <CreatableSelect
                {...reactSelectProps}
                blurInputOnSelect={blurInputOnSelect}
                className={classNames({
                    'cmds-typeahead__select': true,
                    'cmds-typeahead--creatable': true,
                    'is-invalid': isInvalid,
                })}
                classNamePrefix="cmds-typeahead"
                createOptionPosition={createOptionPosition}
                components={components}
                formatCreateLabel={formatCreateLabel}
                isDisabled={isDisabled}
                instanceId={id}
                noOptionsMessage={noOptionsMessage}
                styles={selectStyles as Partial<Styles>}
            />
        );
    };

    return (
        <div
            className={classNames({
                'cmds-typeahead': true,
                [`cmds-typeahead--version-${version}`]: true,
                [`cmds-typeahead--theme-${theme}`]: theme,
                [`qa-typeahead-${id}`]: id && !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
            })}>
            <label
                className={classNames({
                    'cmds-g-visuallyhidden': hideLabel,
                    'cmds-label': true,
                    [`cmds-label--theme-${theme}`]: theme,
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
