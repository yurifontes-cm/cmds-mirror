import React, {PureComponent, HTMLProps} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Select.scss';
import {CaretIcon} from '@cmds/icon';
import {FormHint} from '@cmds/form-hint';

interface Props {
    className?: string;
    connectRight?: React.ReactNode | React.ReactNode[];
    description?: string;
    defaultValue?: string;
    disabled: boolean;
    errorBlock: boolean;
    errorMessage?: string;
    hasPlaceholder: boolean;
    hideLabel: boolean;
    id: string;
    isInvalid?: boolean;
    label: string;
    required?: boolean;
    placeholderText: string;
    showRequiredStar?: boolean;
    value?: string;
    children: React.ReactNode | React.ReactNode[];
}

/**
 * ## Placeholders
 * When using `placeholderText`, you also need to apply an empty value attribute: `value=""`. See the corresponding example below.
 */
class Select extends PureComponent<Props & React.HTMLProps<HTMLSelectElement>> {
    static propTypes = {
        /**
         * Extension for classes of the select element itself
         */
        className: PropTypes.string,
        /**
         * Allows you to add a component or element that appears to the right of the Select.
         */
        connectRight: PropTypes.node,
        /**
         * Description helper text
         */
        description: PropTypes.string,
        /**
         * Disable the select box
         */
        disabled: PropTypes.bool,
        /**
         * Sets the form hint to be a block or be positioned absolutely
         */
        errorBlock: PropTypes.bool,
        /**
         * Error message
         */
        errorMessage: PropTypes.string,
        /**
         * Allows you to set a disabled placeholder
         */
        hasPlaceholder: PropTypes.bool,
        /**
         * Hide the label
         */
        hideLabel: PropTypes.bool,
        /**
         * Override the default id
         */
        id: PropTypes.string.isRequired,
        /**
         * Signals that the input is in an invalid state
         */
        isInvalid: PropTypes.bool,
        /**
         * Provides a label for the component. Hide with `hideLabel`.
         */
        label: PropTypes.string.isRequired,
        /**
         * Allows you to set the text of the placeholder
         */
        placeholderText: PropTypes.string,
        /**
         * Shows a required star next to the label
         */
        showRequiredStar: PropTypes.bool
    };

    static defaultProps = {
        disabled: false,
        errorBlock: true,
        hasPlaceholder: true,
        hideLabel: false,
        placeholderText: 'Select...',
        showRequiredStar: false
    };

    render() {
        const {
            className = '',
            connectRight,
            hasPlaceholder,
            placeholderText,
            errorBlock,
            errorMessage,
            description,
            isInvalid,
            hideLabel,
            label,
            id,
            children,
            disabled,
            required,
            showRequiredStar,
            ...props
        } = this.props;

        return (
            <div
                className={classNames(
                    {
                        'cmds-select': true
                    },
                    className
                )}
            >
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true
                    })}
                    htmlFor={id}
                >
                    {label} {required && showRequiredStar && <span className="cmds-input-help-text--error">*</span>}
                </label>
                <div className={classNames({'cmds-select__connect-right': connectRight})}>
                    <div className={classNames({'cmds-select__connect-right-inner': connectRight})}>
                        <span className={classNames('cmds-select-inner')}>
                            <select
                                {...props}
                                aria-invalid={isInvalid && true}
                                className={classNames({
                                    'cmds-select__control': true,
                                    [`qa-select-${id}`]: true,
                                    'is-invalid': isInvalid
                                })}
                                disabled={disabled}
                                id={id}
                            >
                                {Boolean(hasPlaceholder) && (
                                    <option disabled={true} value="">
                                        {placeholderText}
                                    </option>
                                )}

                                {children}
                            </select>
                            <CaretIcon className={classNames('cmds-select__icon')} size="16" />
                        </span>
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
                    {connectRight}
                </div>
            </div>
        );
    }
}

export {Select};
