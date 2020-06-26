import React, {forwardRef, PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {FormHint} from '@cmds/form-hint';
import './Input.scss';

interface Props {
    autocomplete?: string;
    /**
     * Allows you to add a component or element that appears to the right of the Input.
     */
    connectRight?: React.ReactNode | React.ReactNode[];
    /**
     * Allows you to set a descriptive text below the input
     */
    description?: React.ReactNode;
    /**
     * Allows you to add an action alongside the descriptive text, to the right of the Input.
     */
    descriptionAction?: React.ReactNode;
    /**
     * Signals that the component is disabled.
     */
    disabled?: boolean;
    /**
     * Sets the error message, dependant on isInvalid
     */
    errorMessage?: React.ReactNode;
    /**
     * Allows the usage of React refs.
     */
    ref?: string;
    /**
     * Visually hides the label
     */
    hideLabel?: boolean;
    /**
     * Allows you to add an icon to the Input.
     */
    icon?: React.ReactNode | React.ReactNode[];
    /**
     * Specifies the position of the icon. By default, it appears on the left.
     */
    iconPosition?: 'left' | 'right';
    /**
     * Allows you to add an icon to the left of the Input. Replaces `icon` and `iconPosition`.
     */
    iconSlotLeft?: React.ReactNode | React.ReactNode[];
    /**
     * Allows you to add an icon to the right of the Input. Replaces `icon` and `iconPosition`.
     */
    iconSlotRight?: React.ReactNode | React.ReactNode[];
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Display the character counter
     */
    isCounterVisible?: boolean;
    /**
     * Allows the input to become focused – only one element in a form is permitted to have this set to `true`.
     */
    isFocused?: boolean;
    /**
     * Signals that the input is in an invalid state
     */
    isInvalid?: boolean;
    /**
     *  Provides a label for the component. Hide with `hideLabel`.
     */
    label: string;
    /**
     * Specifies the maximum number of characters allowed in the input
     */
    maxLength?: number;
    /**
     * Signals that the input is required
     */
    required?: boolean;
    /**
     * Allows setting the type
     */
    type?: 'text' | 'number' | 'password' | 'email' | 'tel' | 'search';
    /**
     * Text value of the input
     */
    value?: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
     */
    qaOverride?: string;
}

interface State {
    counter: number;
    value: string;
}

class InputRaw extends PureComponent<Props & React.HTMLProps<HTMLInputElement>, State> {
    static propTypes = {
        connectRight: PropTypes.node,
        description: PropTypes.node,
        descriptionAction: PropTypes.node,
        disabled: PropTypes.bool,
        errorMessage: PropTypes.string,
        hideLabel: PropTypes.bool,
        icon: PropTypes.node,
        iconPosition: PropTypes.oneOf(['left', 'right']),
        id: PropTypes.string.isRequired,
        isCounterVisible: PropTypes.bool,
        isFocused: PropTypes.bool,
        isInvalid: PropTypes.bool,
        label: PropTypes.string.isRequired,
        maxLength: PropTypes.string,
        required: PropTypes.bool,
        type: PropTypes.string,
        value: PropTypes.string,
        qaOverride: PropTypes.string,
    };

    static defaultProps = {
        iconPosition: 'left',
        maxLength: '255',
        type: 'text',
        hideLabel: false,
        required: false,
    };

    render() {
        const {
            connectRight,
            description,
            descriptionAction,
            disabled,
            errorMessage,
            required,
            hideLabel,
            icon,
            iconPosition,
            iconSlotLeft,
            iconSlotRight,
            id,
            isCounterVisible,
            isInvalid,
            isFocused,
            type,
            label,
            maxLength,
            ref,
            qaOverride,
            ...props
        } = this.props;

        const formHint = (
            <FormHint
                block={true}
                description={description}
                errorMessage={errorMessage}
                id={`${id}-hint`}
                isInvalid={isInvalid}
            />
        );

        if (label === '') {
            console.error('You must provide a label. Use hideLabel={true} to remove it visually');
        }

        if (icon && iconPosition) {
            console.warn(
                'CMDS Warning: The `icon` and `iconPosition` properties are soon to be deprecated. Please use `iconSlotLeft` or `iconSlotRight` instead.'
            );
        }

        return (
            <div>
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                    })}
                    htmlFor={id}>
                    {label}
                </label>
                <div className={classNames({'cmds-input__connect-right': connectRight})}>
                    <div className={classNames({'cmds-select__connect-right-inner': connectRight})}>
                        <div
                            className={classNames({
                                'cmds-input-icon-wrapper': icon || iconSlotLeft || iconSlotRight,
                                'cmds-input-icon-wrapper--position-left': iconSlotLeft || (icon && iconPosition === 'left'),
                                'cmds-input-icon-wrapper--position-right': iconSlotRight || (icon && iconPosition === 'right'),
                            })}>
                            {(iconSlotLeft || (icon && iconPosition === 'left')) && (
                                <div className="cmds-input__icon cmds-input__icon--position-left">{iconSlotLeft || icon}</div>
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
                                ref={ref}
                            />
                            {(iconSlotRight || (icon && iconPosition === 'right')) && (
                                <div className="cmds-input__icon cmds-input-icon--position-right">{iconSlotRight || icon}</div>
                            )}
                        </div>

                        <div className="cmds-input__below">
                            <div>{Boolean(description || isInvalid) && formHint}</div>
                            {(descriptionAction || isCounterVisible) && (
                                <div className="cmds-input__below-actions">
                                    {descriptionAction && (
                                        <div>{descriptionAction}</div>
                                    )}
                                    {isCounterVisible && (
                                        <div className="cmds-input__counter">
                                            {this.props.value ? this.props.value.length : 0} / {maxLength}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                    {connectRight}
                </div>
            </div>
        );
    }
}

/**
 * ## Accessibility
 *
 * `required` prop is to make the input field mandatory and will add the `required` attribute to the input field.
 *
 * `aria-invalid` is used to indicate that the value entered into an input field does not conform to the format expected by the application.
 */
export const Input = forwardRef((props: Props & React.HTMLProps<HTMLInputElement>, ref: any) => {
    return <InputRaw ref={ref} {...props} />;
});
