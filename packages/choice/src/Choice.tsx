import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {CheckIcon} from '@cmds/icon';
import {isNil} from '@cm-utils/is-nil';
import './Choice.scss';

interface ChoiceProps extends React.HTMLProps<HTMLInputElement> {
    appearance: 'none' | 'list' | 'panel' | 'compact-panel';
    checked?: boolean;
    disabled?: boolean;
    heading?: string;
    hideLabel?: boolean;
    id: string;
    label: string;
    onChange: (event: React.FormEvent) => void;
    name: string;
    type: 'radio' | 'checkbox';
}

class Choice extends PureComponent<ChoiceProps> {
    static propTypes = {
        /**
         * Sets the appearance of the component.
         */
        appearance: PropTypes.oneOf(['none', 'list', 'panel', 'compact-panel']),
        /**
         * Signals that the component is checked.
         */
        checked: PropTypes.bool,
        /**
         * Signals that the component is disabled.
         */
        disabled: PropTypes.bool,
        /**
         * Add a heading. Will display above the `label`, when `appearance` is set to `panel` or `compact-panel`.
         */
        heading: PropTypes.string,
        /**
         * Visually hides the label.
         */
        hideLabel: PropTypes.bool,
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
        type: PropTypes.oneOf(['radio', 'checkbox']),
    };

    static defaultProps = {
        appearance: 'none',
        checked: false,
        disabled: false,
        hideLabel: false,
        type: 'radio',
    };

    render() {
        const {
            appearance,
            checked,
            disabled,
            heading,
            hideLabel,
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
            list: 'list',
            panel: 'panel',
            'compact-panel': 'compact-panel',
        };

        const appearanceType = appearanceTypes[appearance];

        const panelAppearance = (appearance === 'panel' || appearance === 'compact-panel');

        return (
            <div
                className={classNames({
                    [`cmds-choice`]: true,
                    [`cmds-choice--panel`]: panelAppearance,
                    [`cmds-choice--${appearanceType}`]: appearanceType,
                })}>
                <input
                    {...inputProps}
                    {...conditionalProps}
                    aria-label={heading ? heading : label}
                    className={classNames({
                        'cmds-choice-input': true,
                        'cmds-choice-input--checkbox': type === 'checkbox' && !panelAppearance,
                        'cmds-g-visuallyhidden': panelAppearance,
                        'is-disabled': disabled,
                        [`qa-input-${id}`]: true,
                    })}
                    disabled={disabled}
                    id={id}
                    name={name}
                    type={type}
                />
                {!panelAppearance && (
                    <label
                        className={classNames({
                            'cmds-choice-label cmds-g-break-word': true,
                            'cmds-g-visuallyhidden': hideLabel,
                        })}
                        htmlFor={id}
                    >
                        {label}
                    </label>
                )}
                {panelAppearance && (
                    <React.Fragment>
                        <label className="cmds-choice-label" htmlFor={id}>
                            <h2 className="cmds-choice-heading">{heading ? heading : label}</h2>
                            {heading && label && <p className="cmds-choice-description">{label}</p>}
                        </label>
                        <CheckIcon className="cmds-choice-icon" size="16" />
                    </React.Fragment>
                )}
            </div>
        );
    }
}

export {Choice};
