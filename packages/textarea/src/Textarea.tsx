import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {FormHint} from '@cmds/form-hint';
import './Textarea.scss';

interface Props {
    description?: React.ReactNode | React.ReactNode[];
    errorBlock: boolean;
    errorMessage?: string;
    hideLabel: boolean;
    id: string;
    isFocused: boolean;
    isInvalid: boolean;
    label: string;
    showRequiredStar: boolean;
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
class Textarea extends PureComponent<Props & React.HTMLProps<HTMLTextAreaElement>> {
    static propTypes = {
        /**
         * Allows you to set a descriptive text below the textarea.
         */
        description: PropTypes.node,
        /**
         * Sets the form hint to be a block or be positioned absolutely
         */
        errorBlock: PropTypes.bool,
        /**
         * Sets the error message, dependant on isInvalid.
         */
        errorMessage: PropTypes.string,
        /**
         * Visually hides the label.
         */
        hideLabel: PropTypes.bool,
        /**
         * A unique identifier for the component
         */
        id: PropTypes.string.isRequired,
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
         * Shows a required star next to the label.
         */
        showRequiredStar: PropTypes.bool,
        /**
         * Sets the textarea to required.
         */
        required: PropTypes.bool,
        /**
         * Sets the resize option of the textarea.
         */
        resize: PropTypes.oneOf(['none','horizontal','vertical']),
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
         */
        qaOverride: PropTypes.string,
    };

    static defaultProps = {
        errorBlock: true,
        isInvalid: false,
        isFocused: false,
        showRequiredStar: false,
        hideLabel: false,
        required: false,
    };

    render() {
        const {
            children,
            description,
            errorBlock,
            errorMessage,
            hideLabel,
            id,
            isFocused,
            isInvalid,
            label,
            required,
            resize,
            showRequiredStar,
            qaOverride,
            ...props
        } = this.props;

        return (
            <div className="cmds-textarea-wrapper">
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                    })}
                    htmlFor={id}
                >
                    {label} {required && showRequiredStar && <span className="cmds-textarea-help-text--error">*</span>}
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
                    })}
                    id={id}
                    required={required}
                >
                    {children}
                </textarea>
                {Boolean(description || isInvalid) && (
                    <FormHint
                        block={errorBlock}
                        description={description}
                        errorMessage={errorMessage}
                        id={`${id}-hint`}
                        isInvalid={isInvalid}
                    />
                )}
            </div>
        );
    }
}

export {Textarea};
