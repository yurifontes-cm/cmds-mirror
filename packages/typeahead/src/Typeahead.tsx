import React, {PureComponent} from 'react';
import classNames from 'classnames';
import Select from 'react-select';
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
}

/**
 * A typeahead component that is used to filter a particular data set where multiple options can be selected.
 */
class Typeahead extends PureComponent<Props> {
    constructor(props: Props) {
        super(props);

        this.state = {
            inputValue: '',
        };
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
    };

    handleBlur = (e) => {
        this.props.onChange({value: e.target.value});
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
            input: (styles) => ({...styles, ...prefixTextStyles(prefixText)}),
            placeholder: (styles) => ({...styles, ...prefixTextStyles(prefixText)}),
            singleValue: (styles, {}) => ({...styles, ...prefixTextStyles(prefixText)}),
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
                    <Select
                        className={classNames({
                            'cmds-typeahead__select': true,
                            'is-invalid': isInvalid,
                        })}
                        classNamePrefix="cmds-typeahead"
                        closeMenuOnSelect={true}
                        components={animatedComponents}
                        onChange={this.handleChange}
                        options={data}
                        isDisabled={isDisabled}
                        instanceId={id}
                        isMulti={isMulti}
                        placeholder={placeholder}
                        noOptionsMessage={() => hideNoOptions && null}
                        styles={prefixText && colourStyles}
                        inputValue={allowNewText && this.state.inputValue}
                        onInputChange={allowNewText && this.handleInputChange}
                        onSelectResetsInput={false}
                        hideSelectedOptions={false}
                        onBlur={this.handleBlur}
                        {...filterOptions}
                    />
                    {connectRight}
                </div>
                {Boolean(isInvalid) && formHint}
            </div>
        );
    }
}

export {Typeahead};
