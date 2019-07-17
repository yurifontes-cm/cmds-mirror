import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {CheckIcon} from '@cmds/icon';
import {isNil} from '@cm-utils/is-nil';
import './Choice.scss';

interface Props {
    appearance: 'none' | 'panel' | 'compact-panel';
    className?: string;
    checked?: boolean;
    defaultChecked?: boolean;
    disabled: boolean;
    errorMessage?: string;
    heading: string,
    id: string;
    isInvalid?: boolean;
    label: string;
    onChange: Function;
    name: string;
    required?: boolean;
    type: 'radio' | 'checkbox';
}

/**
 * Write your component purpose here.
 */
class Choice extends PureComponent<Props & React.HTMLProps<HTMLInputElement>> {
    static propTypes = {
        /**
         * Sets the appearance of the choice. The default is `none`.
         */
        appearance: PropTypes.oneOf(['none', 'panel', 'compact-panel']),
        /**
         * Allows the user to extend the classes of the input.
         */
        className: PropTypes.string,
        /**
         * Signals that a radio button is checked.
         */
        checked: PropTypes.bool,
        /**
         * Signals that the radio button is disabled.
         */
        disabled: PropTypes.bool,
        /**
         * Sets the error message, dependent on `isInvalid`.
         */
        errorMessage: PropTypes.string,
        /**
         * Add a heading.
         */
        heading: PropTypes.string.isRequired,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Signals that the input is in an invalid state.
         */
        isInvalid: PropTypes.bool,
        /**
         * A label that clearly describes a choice.
         */
        label: PropTypes.string.isRequired,
        /**
         * Identifier for a group of radio buttons. All radio buttons in the same group must have the same `name` value, and each different
         * group of radio buttons must have a different `name`.
         */
        name: PropTypes.string,
        /**
         * Primary action for the component.
         */
        onChange: PropTypes.func.isRequired,
        /**
         * Signals that the radio button is required. In a group of radio buttons, you can add the `required` flag to all options, but only
         * one is actually needed, so long as they all share the same `name` value.
         */
        required: PropTypes.bool,
        /**
         * Sets the choice type.
         */
        type: PropTypes.oneOf(['radio', 'checkbox']).isRequired,
    };

    static defaultProps = {
        appearance: 'none',
        checked: false,
        disabled: false,
    }

    render() {
        const {
            appearance,
            className,
            checked,
            disabled,
            errorMessage,
            heading,
            id,
            isInvalid,
            label,
            name,
            required,
            type,
            ...inputProps
        } = this.props;

        const conditionalProps = {
            ...(checked ? {checked} : {}),
        };

        const appearanceTypes = {
            none: 'none',
            panel: 'panel',
            'compact-panel': 'compact-panel',
        };

        const appearanceType = appearanceTypes[appearance];

        return (
            <div className={
                classNames({
                    [`cmds-choice-${type}`]: true,
                    [`cmds-choice-${type}--panel`]: appearance !== 'none',
                    [`cmds-choice-${type}--${appearanceType}`]: appearanceType,
                }, className)
            }>
                {appearance === 'none' && (
                    <label
                        className={classNames({
                            'cmds-choice-radio-label': true,
                            'cmds-g-break-word': true,
                        })}
                        htmlFor={id}
                    >
                        {label}
                    </label>
                )}
                <input
                    {...inputProps}
                    {...conditionalProps}
                    aria-describedby={label || isInvalid ? `${id}-helper` : undefined}
                    aria-invalid={isInvalid || undefined}
                    aria-required={required}
                    className={classNames({
                        'cmds-g-visuallyhidden': appearance !== 'none',
                        'cmds-choice-radio-input': true,
                        'is-invalid': isInvalid,
                        [`qa-input-${id}`]: true,
                    })}
                    disabled={disabled}
                    id={id}
                    name={name}
                    type={type}
                />
                {appearance !== 'none' && (
                    <React.Fragment>
                        <label className="cmds-choice-radio-label"
                            htmlFor={id}>
                            <h2 className="cmds-choice-radio-heading">{heading ? heading : label}</h2>
                            {heading && label && <p className="cmds-choice-radio-description">{label}</p>}
                        </label>
                        <CheckIcon
                            className="cmds-choice-radio-icon"
                            size="16"
                        />
                    </React.Fragment>
                )}
            </div>
        );
    }
};

export { Choice };
