import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import uuid from 'uuid';
import classNames from 'classnames';
import {FormHint} from '@cmds/form-hint';
import './Input.scss';

/**
 * A component that accepts text as an input.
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
        /** Allows setting the type */
        type: PropTypes.string,
    };

    static defaultProps = {
        errorBlock: true,
        id: uuid.v4(),
        label: 'label',
        maxLength: '255',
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
                    {label}
                </label>
                <input
                    aria-describedby={description || isInvalid ? `${id}-helper` : null}
                    aria-invalid={isInvalid || null}
                    aria-required={required}
                    className={classNames(
                        {
                            'cmds-input': true,
                            'is-invalid': isInvalid,
                        },
                        className
                    )}
                    id={id}
                    maxLength={maxLength}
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
