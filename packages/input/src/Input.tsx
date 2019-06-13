import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {FormHint} from '@cmds/form-hint';
import './Input.scss';

interface Props {
    autocomplete?: string;
    connectRight?: React.ReactElement<HTMLElement>[] | React.ReactElement<HTMLElement> | JSX.Element | JSX.Element[];
    className?: string;
    description?: string;
    errorBlock: boolean;
    errorMessage?: string;
    hideLabel: boolean;
    id: string;
    isFocused?: boolean;
    isInvalid?: boolean;
    label: string;
    maxLength?: number;
    required: boolean;
    showRequiredStar: boolean;
    type: 'text' | 'number' | 'password' | 'email' | 'tel' | 'search';
}

/**
 * A component that accepts text as an input.
 *
 * ## Accessibility
 *
 * `required` prop is to make the input field mandatory and will add the `required` attribute to the input field.
 *
 * `aria-invalid` is used to indicate that the value entered into an input field does not conform to the format expected by the application.
 *
 * ### Use of `isFocused={true}`
 *
 * Focus should only be set **once** in a document, i.e. for one element only.
 * The resulting behaviour is that on load, the page will automatically take the user to the element with focus without prior notification.
 * Use this property with caution, and consider the effect this will have on a screen reader.
 * There is an example of a focused input on this page – refresh this page and you can see it in action.
 */
class Input extends PureComponent<Props & React.HTMLProps<HTMLInputElement>> {
    static propTypes = {
        /**
         * Allows the user to extend the classes of the input
         */
        className: PropTypes.string,
        /**
         * Allows you to add a component or element that appears to the right of the element.
         */
        connectRight: PropTypes.node,
        /**
         * Allows you to set a descriptive text below the input
         */
        description: PropTypes.string,
        /**
         * Sets the form hint to be a block or be positioned absolutely
         */
        errorBlock: PropTypes.bool,
        /**
         *  Sets the error message, dependant on isInvalid
         */
        errorMessage: PropTypes.string,
        /**
         * Visually hides the label
         */
        hideLabel: PropTypes.bool,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Allows the input to become focused – only one element in a form is permitted to have this set to `true`.
         */
        isFocused: PropTypes.bool,
        /**
         * Signals that the input is in an invalid state
         */
        isInvalid: PropTypes.bool,
        /**
         *  Provides a label for the input.
         */
        label: PropTypes.string,
        /**
         * Specifies the maximum number of characters allowed in the input
         */
        maxLength: PropTypes.string,
        /**
         * Signals that the input is required
         */
        required: PropTypes.bool,
        /**
         * Shows a required star next to the label
         */
        showRequiredStar: PropTypes.bool,
        /**
         * Allows setting the type
         */
        type: PropTypes.string,
        /**
         * Text value of the input
         */
        value: PropTypes.string,
    };

    static defaultProps = {
        errorBlock: true,
        maxLength: '255',
        showRequiredStar: false,
        type: 'text',
        hideLabel: false,
        required: false,
    };

    render() {
        const {
            connectRight,
            className,
            description,
            errorBlock,
            errorMessage,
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

        const formHint = (
            <FormHint
                block={errorBlock}
                description={description}
                errorMessage={errorMessage}
                id={`${id}-hint`}
                isInvalid={isInvalid}
            />
        );

        return (
            <div
                className={classNames({
                    'cmds-input__inner': !connectRight,
                }, className)}
            >
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                    })}
                    htmlFor={id}>
                    {label} {required && showRequiredStar && <span className="cmds-input-help-text--error">*</span>}
                </label>
                {connectRight ? (
                    <div className="cmds-input__connect-right">
                        <div className="cmds-input__inner">
                            <input
                                {...props}
                                aria-describedby={description || isInvalid ? `${id}-hint` : undefined}
                                aria-invalid={isInvalid || undefined}
                                autoFocus={isFocused}
                                className={classNames({
                                    'cmds-input': true,
                                    [`qa-input-${id}`]: true,
                                    'is-invalid': isInvalid,
                                })}
                                id={id}
                                maxLength={maxLength}
                                required={required}
                                type={type}
                            />
                            {Boolean(description || isInvalid) && formHint}
                        </div>
                        {connectRight}
                    </div>
                ) : (
                    <div>
                        <input
                            {...props}
                            aria-describedby={description || isInvalid ? `${id}-hint` : undefined}
                            aria-invalid={isInvalid || undefined}
                            autoFocus={isFocused}
                            className={classNames({
                                'cmds-input': true,
                                [`qa-input-${id}`]: true,
                                'is-invalid': isInvalid,
                            })}
                            id={id}
                            maxLength={maxLength}
                            required={required}
                            type={type}
                        />
                        {Boolean(description || isInvalid) && formHint}
                    </div>
                )}
            </div>
        );
    }
}

export {Input};
