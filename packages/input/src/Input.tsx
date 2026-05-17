import React, {forwardRef} from 'react';
import {Input as SolarInput} from '@solar/react-input';
import classNames from 'classnames';
import {FormHint} from '@cmds/form-hint';
import './Input.scss';

interface Props {
    /**
     * Allows the input to become automatically focused. Only one element in a form is permitted to have this set to `true`.
     */
    autoFocus?: boolean;
    /**
     * Allows turning on or off auto correct.
     */
    autoCorrect?: 'off' | 'on';
    /**
     * Allows setting autoCapitalize settings.
     */
    autoCapitalize?: 'words' | 'characters' | 'none' | 'off' | 'sentences' | 'on';
    /**
     * Allows setting autoComplete
     */
    autoComplete?: string;
    /**
     * Allows you to add a component or element that appears to the right of the Input.
     */
    connectRight?: React.ReactNode | React.ReactNode[];
    /**
     * Default value of the input.
     */
    defaultValue?: string | undefined;
    /**
     * Allows you to add descriptive text below the Input.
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
     * Sets the error message, dependant on `isInvalid`.
     */
    errorMessage?: React.ReactNode;
    /**
     * Allows the usage of React refs.
     */
    ref?: string;
    /**
     * Visually hides the label.
     */
    hideLabel?: boolean;
    /**
     * Allows you to add an icon to the left of the Input.
     */
    iconSlotLeft?: React.ReactNode | React.ReactNode[];
    /**
     * Allows you to add an icon to the right of the Input.
     */
    iconSlotRight?: React.ReactNode | React.ReactNode[];
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Signals if the counter for maximum character length is visible. `maxLength` must be specified.
     */
    isCounterVisible?: boolean;
    /**
     * Allows positioning the counter at the top or bottom of the input
     */
    counterPosition?: 'bottom' | 'top';
    /**
     * Signals that the component is in an invalid state.
     */
    isInvalid?: boolean;
    /**
     *  Provides a label for the component. Hide with `hideLabel`.
     */
    label: string;
    /**
     * Slot for an icon or lozenge next to the label.
     */
    labelSlot?: React.ReactNode;
    /**
     * Specifies the maximum number of characters allowed in the Input.
     */
    maxLength?: number;
    /**
     * Sets the minimum value for number inputs or datetime-local inputs.
     */
    min?: string | number;
    /**
     * Sets the maximum value for number inputs or datetime-local inputs.
     */
    max?: string | number;
    /**
     * Allows setting a name on the input element.
     */
    name?: string;
    /**
     * Allows setting a pattern for validity.
     */
    pattern?: string;
    /**
     * Callback for the blur event.
     */
    onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /**
     * A function that is called when a change in the component is detected.
     */
    onChange?: (event: React.FormEvent<HTMLInputElement>) => void;
    /**
     * A function that is called when focus in the component is detected.
     */
    onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /**
     * A function that is called when a input on the component is detected.
     */
    onInput?: (event: React.FormEvent<HTMLInputElement>) => void;
    onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    onKeyUp?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    onKeyPress?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    /**
     * A function that is called when paste in the component is detected.
     */
    onPaste?: (event: React.ClipboardEvent<HTMLInputElement>) => void;
    /**
     * A function to capture pointer enter.
     */
    onPointerEnterCapture?: (event: React.PointerEvent) => void;
    /**
     * A function to capture pointer leave.
     */
    onPointerLeaveCapture?: (event: React.PointerEvent) => void;
    /**
     * Placeholder text for the component.
     */
    placeholder?: string;
    /**
     * Sets the component to require user input for successful form submission.
     */
    required?: boolean;
    /**
     * Sets the step attribute for number inputs.
     */
    step?: string | number;
    /**
     * Specifies the input type.
     */
    type?: 'text' | 'number' | 'password' | 'email' | 'tel' | 'search' | 'time' | 'datetime-local';
    /**
     * Specifies the value inside of the Input.
     */
    value?: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const Input = forwardRef<HTMLInputElement, Props>(
    (
        {
            autoFocus,
            autoCorrect,
            connectRight,
            counterPosition = 'bottom',
            defaultValue,
            description,
            descriptionAction,
            disabled,
            errorMessage,
            required = false,
            hideLabel = false,
            iconSlotLeft,
            iconSlotRight,
            id,
            isCounterVisible,
            isInvalid,
            type = 'text',
            label,
            labelSlot,
            maxLength = 255,
            onBlur,
            onChange,
            onFocus,
            onPaste,
            placeholder,
            qaOverride,
            value,
            ...props
        }: Props,
        ref
    ) => {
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

        const shouldShowFormHint = Boolean(description || isInvalid);
        const shouldShowActionsBelowInput = Boolean(descriptionAction || isCounterVisible);
        const shouldShowBelowInputDiv = shouldShowFormHint || shouldShowActionsBelowInput;

        return (
            <div
                className={classNames({
                    'cmds-input-outer': true,
                    [`cmds-input--counter-position-${counterPosition}`]: counterPosition,
                })}>
                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                    <label
                        className={classNames({
                            'cmds-g-visuallyhidden': hideLabel,
                            'cmds-label': true,
                        })}
                        htmlFor={id}>
                        {label}
                    </label>
                    {labelSlot && <div className="cmds-input__label-slot">{labelSlot}</div>}
                </div>
                <div className={classNames({'cmds-input__connect-right': connectRight})}>
                    <div className={classNames({'cmds-input__connect-right-inner': connectRight})}>
                        <div
                            className={classNames({
                                'cmds-input-icon-wrapper': iconSlotLeft || iconSlotRight,
                                'cmds-input-icon-wrapper--position-left': iconSlotLeft,
                                'cmds-input-icon-wrapper--position-right': iconSlotRight,
                            })}>
                            {iconSlotLeft && (
                                <div className="cmds-input__icon cmds-input__icon--position-left">{iconSlotLeft}</div>
                            )}
                            <SolarInput
                                {...props}
                                autoCorrect={autoCorrect}
                                className={classNames({
                                    'cmds-input': true,
                                    [`qa-input-${id}`]: id && !qaOverride,
                                    [`qa-${qaOverride}`]: qaOverride,
                                    [`qa-input-is-invalid`]: isInvalid,
                                    [`qa-input-is-disabled`]: disabled,
                                    'is-invalid': isInvalid,
                                })}
                                aria-describedby={description || isInvalid ? `${id}-hint` : undefined}
                                aria-invalid={isInvalid || undefined}
                                autoFocus={autoFocus}
                                defaultValue={defaultValue}
                                disabled={disabled}
                                id={id}
                                maxLength={maxLength}
                                onBlur={onBlur}
                                onChange={onChange}
                                onFocus={onFocus}
                                onPaste={onPaste}
                                placeholder={placeholder}
                                required={required}
                                type={type}
                                ref={ref}
                                value={value}
                            />
                            {iconSlotRight && (
                                <div className="cmds-input__icon cmds-input-icon--position-right">{iconSlotRight}</div>
                            )}
                        </div>
                        {shouldShowBelowInputDiv && (
                            <div className="cmds-input__below">
                                <div>{shouldShowFormHint && formHint}</div>
                                {shouldShowActionsBelowInput && (
                                    <div className="cmds-input__below-actions">
                                        {descriptionAction && <div>{descriptionAction}</div>}
                                        {isCounterVisible && (
                                            <div className="cmds-input__counter">
                                                {value ? value.length : 0} / {maxLength}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                    {connectRight}
                </div>
            </div>
        );
    }
);

export {Input};
