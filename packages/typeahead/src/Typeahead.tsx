import React, {PureComponent} from 'react';
import classNames from 'classnames';
import Select from 'react-select';
import CreatableSelect from 'react-select/creatable';
import makeAnimated from 'react-select/animated';

const animatedComponents = makeAnimated();

import {FormHint} from '@cmds/form-hint';
import './Typeahead.scss';

interface Data {
    label: string;
    value: string;
}

type Candidate = {
    data: {
        label: string;
        value: string;
    };
    label: string;
    value: string;
};

interface Props {
    /**
     * Allows you to add a component or element that appears to the right of the Typeahead.
     */
    connectRight?: React.ReactNode | React.ReactNode[];
    /** An array of objects with label and value */
    data: Data[];
    /** Id, adds a qa hook and attaches the label to the input */
    id: string;
    /** Sets the error message, dependant on isInvalid */
    errorMessage: string;
    /** Custom filter - predicate on what options to show  */
    customFilter?: (candidate: Candidate, input: string) => boolean;
    /** Visually hides the label. */
    hideLabel?: boolean;
    /** Visually hides the `no options` in the dropdown */
    hideNoOptions?: boolean;
    /** Provides a label for the component. Hide with `hideLabel`. */
    label: string;
    /** An optional placeholder */
    placeholder?: string;
    /** On change event to tell you what you selected */
    onChange: (selectedOption: any) => void;
    /** On change event when the input in the component changes */
    onInputChange?: (value: string) => void;
    /** Signals if the component is disabled. */
    isDisabled?: boolean;
    /** Signals that the component is in an invalid state */
    isInvalid?: boolean;
    /** Allows the typeahead to have multiple options selected with tags */
    isMulti?: boolean;
    /** Add prefix text in the input field */
    prefixText?: string;
    /** Only allows to type from the dropdown options */
    usePreselectedOptions?: boolean;
    /** Allows to add new text in the input field */
    allowNewText?: boolean;
    /** Default value for the input field */
    defaultValue?: string;
    /** Allows new options to be created in the Typeahead menu */
    isCreatable?: boolean;
    /** Whether the menu is open */
    isMenuOpen: boolean;
    /** Determines whether the "create new ..." option should be displayed based on the current input value, select value and options array. */
    isValidNewOption: (value: string) => boolean;
    /** (isCreatable) Exposes the onBlur */
    onBlur?: () => void;
    /** (isCreatable) Exposes the onFocus */
    onFocus?: () => void;
}

interface State {
    inputValue?: string;
    wasInvalid: boolean;
}

/**
 * A typeahead component that is used to filter a particular data set where multiple options can be selected.
 */
class Typeahead extends PureComponent<Props, State> {
    constructor(props: Props) {
        super(props);

        this.state = {
            inputValue: props.defaultValue,
            wasInvalid: false,
        };
    }

    componentDidUpdate(prevProps: Props) {
        // we want to reset the state to the default value when isInvalid is true only once
        if (this.props.defaultValue && this.props.isInvalid && !this.state.wasInvalid) {
            this.setState({...this.state, inputValue: this.props.defaultValue, wasInvalid: true});
        }

        // resets the default value isInvalid reset condition
        if (!this.props.isInvalid && this.state.wasInvalid) {
            this.setState({...this.state, wasInvalid: false});
        }

        // for the blank value updated asynchronously
        if (prevProps.defaultValue !== this.props.defaultValue) {
            this.setState({...this.state, inputValue: this.props.defaultValue});
        }
    }

    handleChange = (value: {value: string; label: string}) => {
        this.setState({
            ...this.state,
            inputValue: value.label,
        });
        this.props.onChange(value);
    };

    handleInputChange = (value: string, reason: {action: string}) => {
        if (reason.action === 'set-value' || reason.action === 'input-blur' || reason.action === 'menu-close') {
            return;
        }

        this.setState({
            ...this.state,
            inputValue: value,
        });

        if (this.props.onInputChange) {
            this.props.onInputChange(value);
        }
    };

    handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        this.props.onChange({value: e.target.value});
    };

    creatableHandleBlur = () => {
        if (this.props.onBlur) {
            this.props.onBlur();
        }
    };

    creatableHandleFocus = () => {
        if (this.props.onFocus) {
            this.props.onFocus();
        }
    };

    creatableHandleInputChange = (inputValue: any) => {
        if (this.props.onInputChange) {
            this.props.onInputChange(inputValue);
        }
    };

    creatableHandleChange = (newValue: any) => {
        this.setState({
            ...this.state,
            inputValue: newValue.value,
        });

        if (this.props.onChange) {
            this.props.onChange(newValue);
        }
    };

    render() {
        const {
            connectRight,
            data,
            errorMessage,
            id,
            hideLabel,
            hideNoOptions,
            label,
            placeholder,
            onChange,
            isDisabled,
            isInvalid,
            customFilter,
            isMulti = false,
            prefixText,
            allowNewText,
            isCreatable,
            defaultValue,
            isMenuOpen,
            isValidNewOption,
        } = this.props;

        const filterOptions = customFilter
            ? {
                  filterOption: customFilter,
              }
            : {};

        const formHint = <FormHint errorMessage={errorMessage} id={`${id}-hint`} isInvalid={isInvalid} />;

        const prefixTextStyles = (prefix: string) => ({
            alignItems: 'center',
            display: 'flex',

            ':before': {
                content: `"${prefix}"`,
                display: 'block',
                marginRight: 8,
            },
        });

        const colourStyles = {
            input: (styles: any) => ({...styles, ...prefixTextStyles(prefixText as any)}),
            placeholder: (styles: any) => ({...styles, ...prefixTextStyles(prefixText as any)}),
            singleValue: (styles: any, {}) => ({...styles, ...prefixTextStyles(prefixText as any)}),
        };

        const renderSelect = () => {
            return (
                <Select
                    className={classNames({
                        'cmds-typeahead__select': true,
                        'is-invalid': isInvalid,
                    })}
                    classNamePrefix="cmds-typeahead"
                    closeMenuOnSelect={true}
                    components={animatedComponents}
                    onChange={this.handleChange as any}
                    options={data}
                    isDisabled={isDisabled}
                    instanceId={id}
                    isMulti={isMulti}
                    placeholder={placeholder}
                    noOptionsMessage={(inputObj) => (hideNoOptions ? null : 'No options')}
                    styles={prefixText && (colourStyles as any)}
                    inputValue={allowNewText && (this.state.inputValue as any)}
                    onInputChange={allowNewText && (this.handleInputChange as any)}
                    onSelectResetsInput={false}
                    hideSelectedOptions={false}
                    onBlur={this.handleBlur as any}
                    {...filterOptions}
                />
            );
        };

        const renderCreatableSelect = () => {
            return (
                <CreatableSelect
                    className={classNames({
                        'cmds-typeahead__select': true,
                        'cmds-typeahead--creatable': true,
                    })}
                    classNamePrefix="cmds-typeahead"
                    styles={prefixText && (colourStyles as any)}
                    options={data}
                    formatCreateLabel={(value) => `Use ${value}`}
                    defaultValue={{value: defaultValue, label: defaultValue}}
                    value={{value: this.state.inputValue, label: this.state.inputValue}}
                    createOptionPosition="first"
                    isValidNewOption={isValidNewOption}
                    onBlur={this.creatableHandleBlur as any}
                    onFocus={this.creatableHandleFocus as any}
                    onInputChange={this.creatableHandleInputChange as any}
                    onChange={this.creatableHandleChange as any}
                    blurInputOnSelect={true}
                    menuIsOpen={isMenuOpen}
                    customFilter={() => true}
                    {...filterOptions}
                />
            );
        };

        return (
            <div
                className={classNames({
                    'cmds-typeahead--newtext': allowNewText,
                    'cmds-typeahead': true,
                    [`qa-typeahead-${id}`]: true,
                })}>
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                    })}
                    htmlFor={id}>
                    {label}
                </label>
                <div className={classNames({'cmds-typeahead__connect-right': connectRight})}>
                    {isCreatable ? renderCreatableSelect() : renderSelect()}
                    {connectRight}
                </div>
                {Boolean(isInvalid) && formHint}
            </div>
        );
    }
}

export {Typeahead};
