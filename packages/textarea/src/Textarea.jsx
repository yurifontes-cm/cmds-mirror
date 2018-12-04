import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import uuid from 'uuid';
import classNames from 'classnames';
import {FormHint} from '@cmds/form-hint';
import './Textarea.scss';

/**
 * A component that accepts text as an input. Unlike the [Input](/#/input) component, Textarea can display multi-line text.
 *
 * ## Accessibility
 *
 * `required` prop is to make the textarea mandatory and will add the `required` attribute to the textarea.
 *
 * `aria-invalid` is used to indicate that the value entered into a textarea does not conform to the format expected by the application.
 */
class Textarea extends PureComponent {
    static propTypes = {
        /**
         * Allows the user to extend the classes of the component.
         */
        className: PropTypes.string,
        /**
         * Allows you to set a descriptive text below the textarea.
        */
        description: PropTypes.string,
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
         * Allows you to specify an id (will override the default).
         */
        id: PropTypes.string,
        /**
         * Allows the textarea to become focused.
        */
        isFocused: PropTypes.bool,
        /**
         * Signals that the textarea is in an invalid state.
        */
        isInvalid: PropTypes.bool,
        /**
         * Provides a label for the textarea.
         */
        label: PropTypes.string,
        /**
         * Shows a required star next to the label.
         */
        showRequiredStar: PropTypes.bool,
    };

    static defaultProps = {
        errorBlock: true,
        id: uuid.v4(),
        label: 'label',
    }

    render() {
        const {
            autoFocus,
            children,
            className,
            description,
            errorBlock,
            errorMessage,
            formHintClass,
            hideLabel,
            id,
            isFocused,
            isInvalid,
            label,
            required,
            showRequiredStar,
            ...props
        } = this.props;

        return (
            <div className={
                classNames({
                    'cmds-textarea-wrapper': true,
                }, className)
            }>
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                    })}
                    htmlFor={id}
                >
                    {label} {required && showRequiredStar && <span className="cmds-input-help-text--error">*</span>}
                </label>
                <textarea
                    {...props}
                    aria-describedby={description || isInvalid ? `${id}-hint` : null}
                    aria-invalid={isInvalid || null}
                    autoFocus={isFocused}
                    className={classNames(
                        {
                            'cmds-textarea': true,
                            'is-invalid': isInvalid,
                            [`qa-textarea-${id}`]: true,
                        }
                    )}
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
