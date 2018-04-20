import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import uuid from 'uuid';
import classNames from 'classnames';
import {FormHint} from '@cmds/form-hint';
import './Textarea.scss';

/**
 * A component that accepts text as an input. Unlike the [Input](/input) component, Textarea can display multi-line text.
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
         * Signals that the textarea is in an invalid state.
        */
        isInvalid: PropTypes.bool,
        /**
         * Provides a label for the textarea.
         */
        label: PropTypes.string,
        /**
         * Placeholder text for the textarea prior to interaction.
         */
        placeholder: PropTypes.string,
        /**
         * Signals that the textarea is required.
         */
        required: PropTypes.bool,
    };

    static defaultProps = {
        errorBlock: true,
        id: uuid.v4(),
        label: 'label',
    }

    render() {
        const {
            children,
            className,
            description,
            errorBlock,
            errorMessage,
            formHintClass,
            hideLabel,
            id,
            isInvalid,
            label,
            placeholder,
            required,
        } = this.props;

        const classList = classNames({
            'cmds-textarea': true,
        }, className);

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
                <textarea
                    aria-describedby={description || isInvalid ? `${id}-helper` : null}
                    aria-invalid={isInvalid || null}
                    className={classNames(
                        {
                            'cmds-textarea': true,
                            'is-invalid': isInvalid,
                        },
                        className
                    )}
                    id={id}
                    placeholder={placeholder}
                    required={required}
                >
                    {children}
                </textarea>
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
        )
    }
};

export { Textarea };
