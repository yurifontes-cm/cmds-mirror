import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import {Input} from '@cmds/input';
import {Select} from '@cmds/select';
import {FormHint} from '@cmds/form-hint';
import classNames from 'classnames';
import './InputSelect.scss';

interface Props {
    className?: string;
    defaultValue?: string;
    disabled: boolean;
    errorMessage?: string;
    id: string;
    isFocused: boolean;
    isInvalid: boolean;
    label: string;
    maxLength: number;
    onInputChange: React.FormEvent<HTMLInputElement>;
    onSelectChange: React.FormEvent<HTMLElement>;
    placeholderText?: string;
    required?: boolean;
    selectPlaceHolderText?: string;
    selectValue?: string;
    inputValue?: string;
    children: React.ReactElement<HTMLFormElement>[] | React.ReactElement<HTMLFormElement> | JSX.Element | JSX.Element[];
}
/**
 * A component that combines the text input with the select box.
 *
 * ## Accessibility
 *
 * `required` prop is to make the input field mandatory and will add the `required` attribute to the input field.
 *
 * `aria-invalid` is used to indicate that the value entered to an input field does not conform to the format expected by the application.
 */
class InputSelect extends PureComponent<Props> {
    static propTypes = {
        defaultValue: PropTypes.string,
        /** Set disabled */
        disabled: PropTypes.bool,
        /** Error message for when it is invalid */
        errorMessage: PropTypes.string,
        /** A unique identifier for the component. */
        id: PropTypes.string.isRequired,
        /** Allows the input to become focused */
        isFocused: PropTypes.bool,
        /** Signals that the input is in an invalid state */
        isInvalid: PropTypes.bool,
        /**  Provides a label for the input. */
        label: PropTypes.string,
        /** Maximum length for the input */
        maxLength: PropTypes.number,
        /** input change function */
        onInputChange: PropTypes.func,
        /** select change function */
        onSelectChange: PropTypes.func,
        /** placeholder text for the input */
        placeholderText: PropTypes.string,
        /** Signals that the input is required */
        required: PropTypes.bool
    };

    static defaultProps = {
        maxLength: 255,
        disabled: false,
        isFocused: false,
        isInvalid: false,
        onInputChange: () => {},
        onSelectChange: () => {}
    };

    render() {
        const {
            disabled,
            defaultValue,
            errorMessage,
            id,
            isInvalid,
            isFocused,
            label,
            children,
            maxLength,
            onSelectChange,
            onInputChange,
            required,
            placeholderText,
            selectPlaceHolderText,
            selectValue,
            inputValue,
            className,
            ...extendedProps
        } = this.props;

        const selectProps = {
            defaultValue
        };

        const ref = {
            ref: isFocused
                ? (input: any) => {
                      if (isFocused && input) {
                          input.focus();
                      }
                  }
                : null
        };

        return (
            <div
                className={classNames(
                    {
                        'cmds-input__wrapper': true
                    },
                    className
                )}
            >
                <legend className="cmds-label">{label}</legend>
                <div
                    className={classNames({
                        'cmds-input-select': true,
                        'is-invalid': isInvalid
                    })}
                >
                    <div className="cmds-input-select__inner">
                        <Input
                            {...extendedProps}
                            disabled={disabled}
                            errorBlock={false}
                            hideLabel={true}
                            id={`${id}-input`}
                            isInvalid={isInvalid}
                            maxLength={maxLength}
                            onChange={onInputChange}
                            placeholder={placeholderText}
                            required={required}
                            value={inputValue}
                            {...ref}
                        />
                    </div>
                    <div className="cmds-input-select__inner">
                        <Select
                            disabled={disabled}
                            errorBlock={false}
                            hideLabel={true}
                            id={`${id}-select`}
                            isInvalid={isInvalid}
                            onChange={onSelectChange}
                            placeholderText={selectPlaceHolderText}
                            value={selectValue}
                            {...selectProps}
                        >
                            {children}
                        </Select>
                    </div>
                </div>
                {isInvalid && <FormHint block={true} errorMessage={errorMessage} id={`${id}-input-select-helper`} isInvalid={isInvalid} />}
            </div>
        );
    }
}

export {InputSelect};
