import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {CheckIcon} from '@cmds/icon';
import {isNil} from '@cm-utils/is-nil';
import './Choice.scss';

interface ChoiceProps extends React.HTMLProps<HTMLInputElement> {
    appearance: 'none' | 'panel' | 'compact-panel';
    checked?: boolean;
    disabled?: boolean;
    heading?: string,
    id: string;
    label: string;
    onChange: (event: React.FormEvent) => void;
    name: string;
    type: 'radio' | 'checkbox';
}

/**
 * The Choice component lets you create a list of grouped radio buttons or checkboxes. Radio buttons allow a single choice. Checkboxes
 * allow multiple choices.
 */
class Choice extends PureComponent<ChoiceProps> {
    static propTypes = {
        /**
         * Sets the appearance of the component. The default is `none`.
         */
        appearance: PropTypes.oneOf(['none', 'panel', 'compact-panel']),
        /**
         * Signals that the component is checked.
         */
        checked: PropTypes.bool,
        /**
         * Signals that the component is disabled.
         */
        disabled: PropTypes.bool,
        /**
         * Add an optional heading. Will display above the `label`, when `appearance` is set to `panel` or `compact-panel`.
         */
        heading: PropTypes.string,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * A label that clearly describes the component.
         */
        label: PropTypes.string.isRequired,
        /**
         * Identifier for a group of Choices. All Choices in the same group must have the same `name` value, and each different
         * group of Choices must have a different `name`.
         */
        name: PropTypes.string.isRequired,
        /**
         * Primary action for the component.
         */
        onChange: PropTypes.func.isRequired,
        /**
         * Sets the type.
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
            checked,
            disabled,
            heading,
            id,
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
                })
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
                    aria-describedby={heading ? heading : label}
                    className={classNames({
                        'cmds-g-visuallyhidden': appearance !== 'none',
                        'cmds-choice-radio-input': true,
                        'is-disabled': disabled,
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

export {Choice};
