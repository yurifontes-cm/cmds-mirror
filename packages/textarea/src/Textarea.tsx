import React, {forwardRef, PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {FormHint} from '@cmds/form-hint';
import './Textarea.scss';

interface Props {
    /**
     * Allows you to set a descriptive text below the textarea.
     */
    description?: React.ReactNode | React.ReactNode[];
    /**
     * Sets the error message, dependant on isInvalid.
     */
    errorMessage?: string;
    /**
     * Sets the height of the textarea.
     */
    height?: 'small' | 'medium' | 'large';
    /**
     * Visually hides the label.
     */
    hideLabel?: boolean;
    /**
     * A unique identifier for the component
     */
    id: string;
    /**
     * Display the character counter
     */
    isCounterVisible?: boolean;
    /**
     * Allows the textarea to become focused.
     */
    isFocused?: boolean;
    /**
     * Signals that the textarea is in an invalid state.
     */
    isInvalid?: boolean;
    /**
     * Provides a label for the component. Hide with `hideLabel`.
     */
    label: string;
    /**
     * Specifies the maximum number of characters allowed in the textarea
     */
    maxLength?: number;
    /**
     * Allows the usage of React refs.
     */
    ref?: string;
    /**
     * Sets the textarea to required.
     */
    required?: boolean;
    /**
     * Sets the resize option of the textarea.
     */
    resize?: 'none' | 'horizontal' | 'vertical';
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
     */
    qaOverride?: string;
}

const Textarea = forwardRef(({
            children,
            description,
            errorMessage,
            height,
            hideLabel = false,
            id,
            isCounterVisible,
            isFocused = false,
            isInvalid = false,
            label,
            maxLength,
            required = false,
            resize,
            qaOverride,
            ...props
        }: Props & React.HTMLProps<HTMLTextAreaElement>, ref: any) => {

        const childrenContent = maxLength && children ? (children as string).substring(0, maxLength) : children;

        return (
            <div className="cmds-textarea-wrapper">
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                    })}
                    htmlFor={id}>
                    {label}
                </label>
                <textarea
                    {...props}
                    aria-describedby={description || isInvalid ? `${id}-hint` : undefined}
                    aria-invalid={isInvalid || undefined}
                    autoFocus={isFocused}
                    className={classNames({
                        'cmds-textarea': true,
                        [`cmds-textarea--resize-${resize}`]: resize,
                        'is-invalid': isInvalid,
                        [`qa-textarea-${id}`]: id && !qaOverride,
                        [`qa-${qaOverride}`]: qaOverride,
                        [`cmds-textarea--${height}`]: height,
                    })}
                    id={id}
                    maxLength={maxLength}
                    ref={ref}
                    required={required}>
                    {childrenContent}
                </textarea>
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
                            {childrenContent ? (childrenContent as string).length : 0} / {maxLength}
                        </div>
                    )}
                </div>
            </div>
        );

});

export {Textarea}