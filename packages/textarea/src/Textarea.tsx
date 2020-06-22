import React, {forwardRef, PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {FormHint} from '@cmds/form-hint';
import './Textarea.scss';

interface Props {
    description?: React.ReactNode | React.ReactNode[];
    errorMessage?: string;
    height?: 'small' | 'medium' | 'large';
    hideLabel: boolean;
    id: string;
    isCounterVisible?: boolean;
    isFocused: boolean;
    isInvalid: boolean;
    label: string;
    maxLength?: number;
    ref?: string;
    required: boolean;
    resize?: 'none' | 'horizontal' | 'vertical';
    qaOverride?: string;
}

/**
 *
 * ## Accessibility
 *
 * `required` prop is to make the textarea mandatory and will add the `required` attribute to the textarea.
 *
 * `aria-invalid` is used to indicate that the value entered into a textarea does not conform to the format expected by the application.
 */
class TextareaRaw extends PureComponent<Props & React.HTMLProps<HTMLTextAreaElement>> {
    static propTypes = {
        /**
         * Allows you to set a descriptive text below the textarea.
         */
        description: PropTypes.node,
        /**
         * Sets the error message, dependant on isInvalid.
         */
        errorMessage: PropTypes.string,
        /**
         * Sets the height of the textarea.
         */
        height: PropTypes.oneOf(['small', 'medium', 'large']),
        /**
         * Visually hides the label.
         */
        hideLabel: PropTypes.bool,
        /**
         * A unique identifier for the component
         */
        id: PropTypes.string.isRequired,
        /**
         * Display the character counter
         */
        isCounterVisible: PropTypes.bool,
        /**
         * Allows the textarea to become focused.
         */
        isFocused: PropTypes.bool,
        /**
         * Signals that the textarea is in an invalid state.
         */
        isInvalid: PropTypes.bool,
        /**
         * Provides a label for the component. Hide with `hideLabel`.
         */
        label: PropTypes.string.isRequired,
        /**
         * Specifies the maximum number of characters allowed in the textarea
         */
        maxLength: PropTypes.number,
        /**
         * Allows the usage of React refs.
         */
        ref: PropTypes.string,
        /**
         * Sets the textarea to required.
         */
        required: PropTypes.bool,
        /**
         * Sets the resize option of the textarea.
         */
        resize: PropTypes.oneOf(['none', 'horizontal', 'vertical']),
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
         */
        qaOverride: PropTypes.string,
    };

    static defaultProps = {
        isInvalid: false,
        isFocused: false,
        hideLabel: false,
        required: false,
    };

    render() {
        const {
            children,
            description,
            errorMessage,
            height,
            hideLabel,
            id,
            isCounterVisible,
            isFocused,
            isInvalid,
            label,
            maxLength,
            ref,
            required,
            resize,
            qaOverride,
            ...props
        } = this.props;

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
    }
}
export const Textarea = forwardRef((props: Props & React.HTMLProps<HTMLTextAreaElement>, ref: any) => {
    return <TextareaRaw ref={ref} {...props} />;
});
