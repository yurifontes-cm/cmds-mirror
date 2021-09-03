import React, {useContext, forwardRef, PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {FormHint} from '@cmds/form-hint';
import {DarkModeContext} from '@cmds/dark-mode-provider';
import './Textarea.scss';

interface Props {
    /**
     * Allows the input area to become automatically focused. Only one element in a form is permitted to have this set to `true`.
     */
    autoFocus?: boolean;
    /**
     * Allows you to add descriptive text below the Textarea.
     */
    description?: React.ReactNode | React.ReactNode[];
    /**
     * Sets the error message, dependant on `isInvalid`.
     */
    errorMessage?: string;
    /**
     * Sets the height of the component. Will be a default height if not set.
     */
    height?: 'small' | 'medium' | 'large';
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
     * Provides a label for the component. Hide with `hideLabel`.
     */
    label: string;
    /**
     * Specifies the maximum number of characters allowed in the Textarea.
     */
    maxLength?: number;
    /**
     * A function that is called when a change in the component is detected.
     */
    onChange: (event: React.FormEvent<HTMLTextAreaElement>) => void;
    /**
     * A function that is called when your mouse releases on the Textarea.
     */
    onMouseUp?: (event: React.FormEvent<HTMLTextAreaElement>) => void;
    /**
     * A function that is called when your mouse is pressed down on the Textarea.
     */
    onMouseDown?: (event: React.FormEvent<HTMLTextAreaElement>) => void;
    /**
     * A function that is called when the Textarea loses focus.
     */
    onBlur?: (event: React.FormEvent<HTMLTextAreaElement>) => void;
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
     * Contents of the Textarea.
     */
    value: string;
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

const Textarea = forwardRef<HTMLTextAreaElement, Props & React.HTMLProps<HTMLTextAreaElement>>(({
            description,
            errorMessage,
            height,
            hideLabel = false,
            id,
            isCounterVisible,
            autoFocus = false,
            isInvalid = false,
            label,
            maxLength,
            onChange,
            onMouseDown = () => {},
            onMouseUp = () => {},
            onBlur = () => {},
            required = false,
            resize,
            qaOverride,
            value,
            version = 'current',
            ...props
        }: Props & React.HTMLProps<HTMLTextAreaElement>, ref) => {

        const {theme} = useContext(DarkModeContext);

        const textareaValue = maxLength && value ? (value as string).substring(0, maxLength) : value;

        const showHints = Boolean(description || isInvalid || isCounterVisible);

        return (
            <div className="cmds-textarea-wrapper">
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                        [`cmds-label--theme-${theme}`]: theme,
                    })}
                    htmlFor={id}>
                    {label}
                </label>
                <textarea
                    {...props}
                    aria-describedby={description || isInvalid ? `${id}-hint` : undefined}
                    aria-invalid={isInvalid || undefined}
                    autoFocus={autoFocus}
                    className={classNames({
                        'cmds-textarea': true,
                        [`cmds-textarea--theme-${theme}`]: theme,
                        [`cmds-textarea--version-${version}`]: true,
                        [`cmds-textarea--resize-${resize}`]: resize,
                        'is-invalid': isInvalid,
                        [`qa-textarea-${id}`]: id && !qaOverride,
                        [`qa-${qaOverride}`]: qaOverride,
                        [`cmds-textarea--${height}`]: height,
                    })}
                    id={id}
                    onMouseDown={onMouseDown}
                    onMouseUp={onMouseUp}
                    onBlur={onBlur}
                    maxLength={maxLength}
                    onChange={onChange}
                    ref={ref}
                    required={required}
                    value={textareaValue}
                />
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
                        {isCounterVisible && (
                            <div className="cmds-textarea__counter">
                                {value ? (value as string).length : 0} / {maxLength}
                            </div>
                        )}
                    </div>
                )}
            </div>
        );

});

export {Textarea}