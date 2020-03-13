import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {FormHint} from '@cmds/form-hint';
import './Input.scss';

export interface Props {
    autocomplete?: string;
    connectRight?: React.ReactNode | React.ReactNode[];
    description?: React.ReactNode;
    disabled?: boolean;
    errorBlock?: boolean;
    errorMessage?: React.ReactNode;
    forwardedRef?: string;
    hideLabel?: boolean;
    icon?: React.ReactNode | React.ReactNode[];
    iconPosition?: 'left' | 'right';
    id: string;
    isFocused?: boolean;
    isInvalid?: boolean;
    label: string;
    maxLength?: number;
    required?: boolean;
    showRequiredStar?: boolean;
    type?: 'text' | 'number' | 'password' | 'email' | 'tel' | 'search';
    qaOverride?: string;
}

/**
 * ## Accessibility
 *
 * `required` prop is to make the input field mandatory and will add the `required` attribute to the input field.
 *
 * `aria-invalid` is used to indicate that the value entered into an input field does not conform to the format expected by the application.
 */
class InputRaw extends PureComponent<Props & React.HTMLProps<HTMLInputElement>> {
    static propTypes = {
        /**
         * Allows you to add a component or element that appears to the right of the Input.
         */
        connectRight: PropTypes.node,
        /**
         * Allows you to set a descriptive text below the input
         */
        description: PropTypes.string,
        /**
         * Signals that the component is disabled.
         */
        disabled: PropTypes.bool,
        /**
         * Sets the form hint to be a block or be positioned absolutely
         */
        errorBlock: PropTypes.bool,
        /**
         *  Sets the error message, dependant on isInvalid
         */
        errorMessage: PropTypes.string,
        /**
         * Visually hides the label
         */
        hideLabel: PropTypes.bool,
        /**
         * Allows you to add an icon to the Input.
         */
        icon: PropTypes.node,
        /**
         * Specifies the position of the icon. By default, it appears on the left.
         */
        iconPosition: PropTypes.oneOf(['left', 'right']),
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Allows the input to become focused – only one element in a form is permitted to have this set to `true`.
         */
        isFocused: PropTypes.bool,
        /**
         * Signals that the input is in an invalid state
         */
        isInvalid: PropTypes.bool,
        /**
         *  Provides a label for the component. Hide with `hideLabel`.
         */
        label: PropTypes.string.isRequired,
        /**
         * Specifies the maximum number of characters allowed in the input
         */
        maxLength: PropTypes.string,
        /**
         * Signals that the input is required
         */
        required: PropTypes.bool,
        /**
         * Shows a required star next to the label
         */
        showRequiredStar: PropTypes.bool,
        /**
         * Allows setting the type
         */
        type: PropTypes.string,
        /**
         * Text value of the input
         */
        value: PropTypes.string,
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
         */
        qaOverride: PropTypes.string,
    };

    static defaultProps = {
        errorBlock: true,
        iconPosition: 'left',
        maxLength: '255',
        showRequiredStar: false,
        type: 'text',
        hideLabel: false,
        required: false,
    };

    render() {
        const {
            connectRight,
            description,
            disabled,
            errorBlock,
            errorMessage,
            required,
            hideLabel,
            icon,
            iconPosition,
            id,
            isInvalid,
            isFocused,
            type,
            label,
            maxLength,
            showRequiredStar,
            forwardedRef,
            qaOverride,
            ...props
        } = this.props;

        const formHint = (
            <FormHint
                block={errorBlock}
                description={description}
                errorMessage={errorMessage}
                id={`${id}-hint`}
                isInvalid={isInvalid}
            />
        );

        if (label === '') {
            console.error('You must provide a label. Use hideLabel={true} to remove it visually');
        }

        return (
            <div>
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                    })}
                    htmlFor={id}>
                    {label} {required && showRequiredStar && <span className="cmds-input-help-text--error">*</span>}
                </label>
                <div className={classNames({'cmds-input__connect-right': connectRight})}>
                    <div className={classNames({'cmds-select__connect-right-inner': connectRight})}>
                        <div
                            className={classNames({
                                'cmds-input-icon-wrapper': icon,
                                [`cmds-input-icon-wrapper--position-${iconPosition}`]: icon && iconPosition,
                            })}>
                            {icon && iconPosition === 'left' && (
                                <div className="cmds-input__icon cmds-input__icon--position-left">{icon}</div>
                            )}
                            <input
                                {...props}
                                aria-describedby={description || isInvalid ? `${id}-hint` : undefined}
                                aria-invalid={isInvalid || undefined}
                                autoFocus={isFocused}
                                className={classNames({
                                    'cmds-input': true,
                                    [`qa-input-${id}`]: id && !qaOverride,
                                    [`qa-${qaOverride}`]: qaOverride,
                                    'is-invalid': isInvalid,
                                })}
                                disabled={disabled}
                                id={id}
                                maxLength={maxLength}
                                required={required}
                                type={type}
                                ref={forwardedRef}
                            />
                            {icon && iconPosition === 'right' && (
                                <div className="cmds-input__icon cmds-input-icon--position-right">{icon}</div>
                            )}
                        </div>
                        {Boolean(description || isInvalid) && formHint}
                    </div>
                    {connectRight}
                </div>
            </div>
        );
    }
}

export {InputRaw};
