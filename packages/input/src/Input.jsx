import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import uuid from 'uuid';
import classNames from 'classnames';
import {FormHint} from '@cmds/form-hint';
import './Input.scss';

/**
 * A component that accepts text as an input.
 *
 * ## Accessibility
 *
 * `required` prop is to make the input field mandatory and will add the `required` attribute to the input field.
 *
 * `aria-invalid` is used to indicate that the value entered into an input field does not conform to the format expected by the application.
 */
class Input extends PureComponent {
    static propTypes = {
        /** Allows the user to extend the classes of the input */
        className: PropTypes.string,
        /** Allows you to set a descriptive text below the input */
        description: PropTypes.string,
        /** Sets the form hint to be a block or be positioned absolutely */
        errorBlock: PropTypes.bool,
        /**  Sets the error message, dependant on isInvalid */
        errorMessage: PropTypes.string,
        /** Visually hides the label */
        hideLabel: PropTypes.bool,
        /** Allows you to specify an id (will override the default) */
        id: PropTypes.string,
        /** Allows the input to become focused */
        isFocused: PropTypes.bool,
        /** Signals that the input is in an invalid state */
        isInvalid: PropTypes.bool,
        /**  Provides a label for the input. */
        label: PropTypes.string,
        /** Specifies the maximum number of characters allowed in the input */
        maxLength: PropTypes.string,
        /** Signals that the input is required */
        required: PropTypes.bool,
        /** Shows a required star next to the label */
        showRequiredStar: PropTypes.bool,
        /** Allows setting the type */
        type: PropTypes.string,
    };

    static defaultProps = {
        errorBlock: true,
        id: uuid.v4(),
        label: 'label',
        maxLength: '255',
        showRequiredStar: false,
        type: 'text',
    };

    render() {
        const {
            className = '',
            description,
            errorBlock,
            errorMessage,
            formHintClass,
            required,
            hideLabel,
            id,
            isInvalid,
            isFocused,
            type,
            label,
            maxLength,
            showRequiredStar,
            ...props
        } = this.props;

        const ref = {
            ref: isFocused ?
                input => {
                    if (isFocused && input) {
                        input.focus();
                    }
                } :
                null,
        };

        return (
            <div>
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                    })}
                    htmlFor={id}
                >
                    {label} {showRequiredStar && <span className="cmds-input-help-text--error">*</span>}
                </label>
                <input
                    aria-describedby={description || isInvalid ? `${id}-helper` : null}
                    aria-invalid={isInvalid || null}
                    className={classNames(
                        {
                            'cmds-input': true,
                            'is-invalid': isInvalid,
                        },
                        className
                    )}
                    id={id}
                    maxLength={maxLength}
                    required={required}
                    type={type}
                    {...ref}
                    {...props}
                />
                {Boolean(description || isInvalid) && (
                    <FormHint
                        block={errorBlock}
                        description={description}
                        errorMessage={errorMessage}
                        id={`${id}-helper`}
                        isInvalid={isInvalid}
                    />
                )}
            </div>
        );
    }
}

export {Input};
