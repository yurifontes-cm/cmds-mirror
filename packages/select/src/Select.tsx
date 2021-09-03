import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Select.scss';
import {CaretIcon} from '@cmds/icon';
import {FormHint} from '@cmds/form-hint';
import {DarkModeContext} from '@cmds/dark-mode-provider';

interface Props {
    connectRight?: React.ReactNode | React.ReactNode[];
    description?: string;
    defaultValue?: string;
    disabled: boolean;
    errorMessage?: string;
    hasPlaceholder: boolean;
    hideLabel: boolean;
    id: string;
    isInvalid?: boolean;
    label: string;
    required?: boolean;
    placeholderText: string;
    value?: string;
    children: React.ReactNode | React.ReactNode[];
    qaOverride?: string;
    version?: 'legacy' | 'current' | 'next';
}

class Select extends PureComponent<Props & React.HTMLProps<HTMLSelectElement>> {
    static propTypes = {
        /**
         * Contents of the Select. Must be `option` elements.
         */
        children: PropTypes.node,
        /**
         * Allows you to add a component or element that appears to the right of the Select.
         */
        connectRight: PropTypes.node,
        /**
         * Specifies the default selected value of the component.
         */
        defaultValue: PropTypes.string,
        /**
         * Allows you to add descriptive text below the Select.
         */
        description: PropTypes.string,
        /**
         * Signals that the component is disabled.
         */
        disabled: PropTypes.bool,
        /**
         * Sets the error message, dependant on `isInvalid`.
         */
        errorMessage: PropTypes.string,
        /**
         * Signals if the placeholder is present or disabled.
         */
        hasPlaceholder: PropTypes.bool,
        /**
         * Visually hides the label.
         */
        hideLabel: PropTypes.bool,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Signals that the input is in an invalid state.
         */
        isInvalid: PropTypes.bool,
        /**
         * Provides a label for the component. Hide with `hideLabel`.
         */
        label: PropTypes.string.isRequired,
        /**
         * Allows you to set the placeholder text.
         */
        placeholderText: PropTypes.string,
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
         */
        qaOverride: PropTypes.string,
        /**
         * Sets the component to require user input for successful form submission.
         */
        required: PropTypes.string,
        /**
         * Specifies the value of the Select.
         */
        value: PropTypes.string,
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
    };

    static defaultProps = {
        disabled: false,
        hasPlaceholder: true,
        hideLabel: false,
        placeholderText: 'Select...',
        version: 'current',
    };

    static contextType = DarkModeContext;
    context!: React.ContextType<typeof DarkModeContext>;

    render() {
        const {
            connectRight,
            hasPlaceholder,
            placeholderText,
            errorMessage,
            description,
            isInvalid,
            hideLabel,
            label,
            id,
            children,
            disabled,
            required,
            qaOverride,
            version,
            ...props
        } = this.props;

        const {theme} = this.context;

        if (label === '') {
            console.error('You must provide a label. Use hideLabel={true} to remove it visually');
        }

        return (
            <div
                className={classNames({
                'cmds-select': true,
                [`cmds-select--version-${version}`]: true,
                [`cmds-select--theme-${theme}`]: theme,
            })}>
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                        [`cmds-label--theme-${theme}`]: theme,
                    })}
                    htmlFor={id}
                >
                    {label}
                </label>
                <div className={classNames({'cmds-select__connect-right': connectRight})}>
                    <div className={classNames({'cmds-select__connect-right-inner': connectRight})}>
                        <span className="cmds-select-inner">
                            <select
                                {...props}
                                aria-invalid={isInvalid && true}
                                className={classNames({
                                    'cmds-select__control': true,
                                    [`qa-select-${id}`]: id && !qaOverride,
                                    [`qa-${qaOverride}`]: qaOverride,
                                    'is-invalid': isInvalid,
                                })}
                                required={required}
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
                            <span className="cmds-select__icon">
                                <CaretIcon size="16" />
                            </span>
                        </span>
                        {Boolean(description || isInvalid) && (
                            <FormHint
                                block={true}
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
