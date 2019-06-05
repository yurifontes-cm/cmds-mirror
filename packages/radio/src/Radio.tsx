import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Radio.scss';

interface Props {
    className?: string;
    checked?: boolean;
    defaultChecked?: boolean;
    description?: string;
    disabled: boolean;
    errorMessage?: string;
    id: string;
    isInvalid?: boolean;
    label: string;
    onChange: Function;
    name: string;
    required?: boolean;
}

/**
 * Radio buttons are used when a list of two or more options are mutually exclusive. The user is only able to select one option.
 */

class Radio extends PureComponent<Props & React.HTMLProps<HTMLInputElement>> {
    static propTypes = {
        /**
         * Allows the user to extend the classes of the input.
         */
        className: PropTypes.string,
        /**
         * Signals that a radio button is checked.
         */
        checked: PropTypes.bool,
        /**
         * Adds text under a radio button to further explain its purpose.
         */
        description: PropTypes.string,
        /**
         * Signals that the radio button is disabled.
         */
        disabled: PropTypes.bool,
        /**
         * Sets the error message, dependent on `isInvalid`.
         */
        errorMessage: PropTypes.string,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Signals that the input is in an invalid state.
         */
        isInvalid: PropTypes.bool,
        /**
         * A label that clearly describes a radio button.
         */
        label: PropTypes.string.isRequired,
        /**
         * Identifier for a group of radio buttons. All radio buttons in the same group must have the same `name` value, and each different
         * group of radio buttons must have a different `name`.
         */
        name: PropTypes.string,
        /**
         * Primary action for the component.
         */
        onChange: PropTypes.func.isRequired,
        /**
         * Signals that the radio button is required. In a group of radio buttons, you can add the `required` flag to all options, but only
         * one is actually needed, so long as they all share the same `name` value.
         */
        required: PropTypes.bool,
    };

    static defaultProps = {
        checked: false,
        disabled: false,
    }

    render() {
        const {
            className,
            checked,
            description,
            disabled,
            errorMessage,
            id,
            isInvalid,
            label,
            name,
            required,
            ...inputProps
        } = this.props;

        const conditionalProps = {
            ...(checked ? {checked} : {}),
        };

        return (
            <div className={
                classNames({
                    'cmds-radio': true,
                }, className)
            }>
                <label
                    className={classNames({
                        'cmds-radio-label': true,
                        'cmds-g-break-word': true,
                    })}
                    htmlFor={id}
                >
                    {label}
                </label>
                <input
                    {...conditionalProps}
                    {...inputProps}
                    aria-describedby={description || isInvalid ? `${id}-helper` : undefined}
                    aria-invalid={isInvalid || undefined}
                    aria-required={required}
                    className={classNames({
                        'cmds-radio-control': true,
                        'is-invalid': isInvalid,
                        [`qa-input-${id}`]: true,
                    })}
                    disabled={disabled}
                    id={id}
                    name={name}
                    type="radio"
                />
                {Boolean(description || isInvalid) && (
                    <div
                        className={classNames({
                            'cmds-radio-help-text': true,
                            'cmds-radio-help-text--error': isInvalid,
                        })}
                        id={`${id}-helper`}
                    >
                        {isInvalid ? errorMessage : description}
                    </div>
                )}
            </div>
        );
    }
}

export {Radio};
