import React, {forwardRef, PureComponent} from 'react';
import {Textarea as SolarTextarea} from '@solar/react-textarea';
import classNames from 'classnames';
import {FormHint} from '@cmds/form-hint';
import './Textarea.scss';

interface Props {
    /**
     * Allows the input area to become automatically focused. Only one element in a form is permitted to have this set to `true`.
     */
    autoFocus?: boolean;
    /**
     * Allows for a custom counter in place of the one provided by default.
     */
    counterSlot?: React.ReactNode;
    /**
     * Sets the position of the counter.
     */
    counterPosition?: 'bottom' | 'top';
    /**
     * Allows you to add descriptive text below the Textarea.
     */
    description?: React.ReactNode | React.ReactNode[];
    /**
     * Signals if the component is disabled.
     */
    disabled?: boolean;
    /**
     * Sets the error message, dependant on `isInvalid`.
     */
    errorMessage?: string;
    /**
     * Sets the height of the component. Will be a default height if not set.
     */
    height?: 'small' | 'medium' | 'large' | 'x-large';
    /**
     * Visually hides the label.
     */
    hideLabel?: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Signals if the counter for maximum character length is visible. `maxLength` must be specified.
     */
    isCounterVisible?: boolean;
    /**
     * Signals that the component is in an invalid state.
     */
    isInvalid?: boolean;
    /**
     * Sets field sizing to content
     */
    hasFieldSizing?: boolean;
    /**
     * Provides a label for the component. Hide with `hideLabel`.
     */
    label: string;
    /**
     * Slot for an icon or lozenge next to the label.
     */
    labelSlot?: React.ReactNode;
    /**
     * Specifies the maximum number of characters allowed in the Textarea.
     */
    maxLength?: number;
    /**
     * Allows you to set a name to the textarea
     */
    name?: string;
    /**
     * A function that is called when the Textarea loses focus.
     */
    onBlur?: (event: React.FormEvent<HTMLTextAreaElement>) => void;
    /**
     * A function that is called when a change in the component is detected.
     */
    onChange: (event: React.FormEvent<HTMLTextAreaElement>) => void;
    /**
     * A function that is called when focusing the component is detected.
     */
    onFocus?: (event: React.FormEvent<HTMLTextAreaElement>) => void;
    /**
     * A function that is called when your mouse is pressed down on the Textarea.
     */
    onMouseDown?: (event: React.FormEvent<HTMLTextAreaElement>) => void;
    /**
     * A function that is called when your mouse releases on the Textarea.
     */
    onMouseUp?: (event: React.FormEvent<HTMLTextAreaElement>) => void;
    /**
     * Placeholder text for the component.
     */
    placeholder?: string;
    /**
     * Sets the component to require user input for successful form submission.
     */
    required?: boolean;
    /**
     * Signals if the component has the ability to be resized.
     */
    resize?: 'none' | 'horizontal' | 'vertical';
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Adds any toolbar actions below the text field but above the description, error message, or counter.
     */
    toolbarSlot?: React.ReactNode | React.ReactNode[];
    /**
     * Contents of the Textarea.
     */
    value: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, Props>(
    (
        {
            counterSlot,
            counterPosition = 'bottom',
            description,
            disabled,
            errorMessage,
            height,
            hasFieldSizing,
            hideLabel = false,
            id,
            isCounterVisible,
            autoFocus = false,
            isInvalid = false,
            label,
            maxLength,
            onChange,
            onFocus,
            onBlur = () => {},
            onMouseDown = () => {},
            onMouseUp = () => {},
            placeholder,
            required = false,
            resize,
            qaOverride,
            toolbarSlot,
            labelSlot,
            value,
            ...props
        }: Props,
        ref
    ) => {
        const textareaValue = maxLength && value ? (value as string).substring(0, maxLength) : value;

        const showHints = Boolean(description || isInvalid || isCounterVisible);

        return (
            <div
                className={classNames({
                    'cmds-textarea': true,
                    'is-invalid': isInvalid,
                    'cmds-textarea--has-toolbar': toolbarSlot,
                    [`cmds-textarea--resize-${resize}`]: resize,
                    [`cmds-textarea--${height}`]: height,
                    [`cmds-textarea--counter-position-${counterPosition}`]: counterPosition,
                    'cmds-textarea--has-field-sizing-content': hasFieldSizing,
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
                    {labelSlot && <div className="cmds-textarea__label-slot">{labelSlot}</div>}
                </div>
                <div className="cmds-textarea__inner-focus">
                    <SolarTextarea
                        {...props}
                        className={classNames({
                            'cmds-textarea__inner': true,
                            [`qa-textarea-${id}`]: id,
                            [`qa-textarea-is-invalid`]: isInvalid,
                            [`qa-textarea-is-disabled`]: disabled,
                        })}
                        aria-describedby={description || isInvalid ? `${id}-hint` : undefined}
                        aria-invalid={isInvalid || undefined}
                        autoFocus={autoFocus}
                        disabled={disabled}
                        id={id}
                        onBlur={onBlur}
                        onFocus={onFocus}
                        onMouseDown={onMouseDown}
                        onMouseUp={onMouseUp}
                        maxLength={maxLength}
                        onChange={onChange}
                        placeholder={placeholder}
                        ref={ref}
                        required={required}
                        value={textareaValue}
                    />
                    {toolbarSlot && <div className="cmds-textarea__toolbar">{toolbarSlot}</div>}
                </div>
                {showHints && (
                    <div className="cmds-textarea__hints">
                        <div>
                            {Boolean(description || isInvalid) && (
                                <FormHint
                                    block={true}
                                    description={description}
                                    errorMessage={errorMessage}
                                    id={`${id}-hint`}
                                    isInvalid={isInvalid}
                                />
                            )}
                        </div>
                        {(isCounterVisible || counterSlot) && (
                            <div className="cmds-textarea__counter">
                                {counterSlot ? (
                                    <span className="cmds-textarea__counter-custom-value">{counterSlot}</span>
                                ) : (
                                    <span className="cmds-textarea__counter-preset-value">
                                        {value ? (value as string).length : 0} / {maxLength}
                                    </span>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        );
    }
);

export {Textarea};
