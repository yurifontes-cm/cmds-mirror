import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {CheckIcon as CMDSCheckIcon} from '@cmds/icon';
import './Choice.scss';
import {CheckIcon, CheckboxIcon, CheckboxSelectedIcon, RadioIcon, RadioSelectedIcon} from './Icons';

interface ChoiceProps {
    ariaLabel?: string;
    appearance: 'none' | 'list' | 'panel' | 'compact-panel' | 'base-panel';
    autoFocus?: boolean;
    checked?: boolean;
    disabled?: boolean;
    defaultChecked?: boolean;
    heading?: string;
    hideLabel?: boolean;
    id: string;
    isCheckboxVisible?: boolean;
    isIndeterminate?: boolean;
    label: React.ReactNode;
    required?: boolean;
    onChange: (event: React.FormEvent<HTMLInputElement>) => void;
    name: string;
    type: 'radio' | 'checkbox';
    qaOverride?: string;
    version?: 'legacy' | 'current' | 'next';
    theme?: 'light' | 'dark';
}

class Choice extends PureComponent<ChoiceProps, {}> {
    static propTypes = {
        /**
         * Sets the appearance of the component.
         */
        appearance: PropTypes.oneOf(['none', 'list', 'panel', 'compact-panel', 'base-panel']),
        /**
         * Supplies an accessible label for the Choice. Should be supplied if `label` is not a string.
         */
        ariaLabel: PropTypes.string,
        /**
         * Allows the Choice to become automatically focused. Only one element in a form is permitted to have this set to `true`.
         */
        autoFocus: PropTypes.bool,
        /**
         * Signals that the component is checked.
         */
        checked: PropTypes.bool,
        /**
         * Signals the default checked state of the component.
         */
        defaultChecked: PropTypes.bool,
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
         * Visually displays the checkbox for `compact-panel` appearance.
         */
        isCheckboxVisible: PropTypes.bool,
        /**
         * Signals that the component is in an indeterminate state and will apply the appropriate visual styling.
         */
        isIndeterminate: PropTypes.bool,
        /**
         * Provides a label for the component. Hide with `hideLabel`.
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
         * Sets the component to require user input for successful form submission.
         */
        required: PropTypes.bool,
        /**
         * Specifies the type of Choice.
         */
        type: PropTypes.oneOf(['radio', 'checkbox']),
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
         */
        qaOverride: PropTypes.string,
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
        /**
         * Sets the theme for the component.
         */ 
        theme: PropTypes.oneOf(['light', 'dark']), 
    };

    static defaultProps = {
        appearance: 'none',
        disabled: false,
        hideLabel: false,
        isCheckboxVisible: false,
        isIndeterminate: false,
        type: 'radio',
        version: 'current',
        theme: 'light',
    };

    render() {
        const {
            appearance,
            ariaLabel,
            autoFocus,
            disabled,
            heading,
            hideLabel,
            id,
            isCheckboxVisible,
            isIndeterminate,
            label,
            name,
            required,
            type,
            qaOverride,
            checked,
            version,
            theme,
            ...inputProps
        } = this.props;

        const appearanceTypes = {
            none: 'none',
            list: 'list',
            panel: 'panel',
            'compact-panel': 'compact-panel',
            'base-panel': 'base-panel',
        };

        const appearanceType = appearanceTypes[appearance];

        const hasPanelAppearance = ['panel', 'compact-panel', 'base-panel'].includes(appearance);

        const showStyledCheckbox = version === 'current' && isCheckboxVisible && type === 'checkbox' && appearance === 'compact-panel';

        const showPanelIcon = (choiceVersion: string | undefined, panelAppearance: string, panelType: string, panelChecked: boolean | undefined) => {
            const currentVersionIcon = <CMDSCheckIcon size="16" />;

            const showRadioIcon = checked ? <RadioSelectedIcon /> : <RadioIcon />;
            const showCheckboxIcon = checked ? <CheckboxSelectedIcon /> : <CheckboxIcon />;

            const showCompactPanelIcon = (type === 'radio') ? showRadioIcon : showCheckboxIcon;

            const nextVersionIcon = (appearance === 'compact-panel') ? showCompactPanelIcon : <CheckIcon />;

            return (
                <span className="cmds-choice-icon">
                    {choiceVersion === 'next' ? nextVersionIcon : currentVersionIcon}
                </span>
            );
        }

        // Display a warning message if isCheckboxVisible is used
        if (isCheckboxVisible) {
            console.warn(
                'CMDS warning: The property `isCheckboxVisible` is flagged for deprecation and will be removed soon. Please upgrade the @cmds/choice package, which will no longer need this boolean.'
            );
        }

        return (
            <div
                className={classNames({
                    [`cmds-choice`]: true,
                    [`cmds-choice--version-${version}`]: true,
                    [`cmds-choice--panel`]: hasPanelAppearance,
                    [`cmds-choice--${appearanceType}`]: appearanceType,
                    [`cmds-choice--theme-${theme}`]: theme,
                })}>
                {hasPanelAppearance ? (
                    <React.Fragment>
                        <input
                            {...inputProps}
                            checked={checked}
                            aria-label={ariaLabel || (heading ? heading : (label as string))}
                            autoFocus={autoFocus}
                            className={classNames(
                                {
                                    'is-disabled': disabled,
                                    'is-checkbox-visible': showStyledCheckbox,
                                    'cmds-g-visuallyhidden': true,
                                    [`qa-input-${id}`]: id && !qaOverride,
                                },
                                'cmds-choice-input'
                            )}
                            disabled={disabled}
                            id={id}
                            name={name}
                            type={type}
                        />
                        {showStyledCheckbox && (
                            <div className="cmds-choice-styled-wrapper">
                                <div className="cmds-choice-styled cmds-choice-styled--checkbox" />
                            </div>
                        )}
                        <label
                            className={classNames({
                                'cmds-choice-label': true,
                                [`qa-choice-label-${id}`]: id && !qaOverride,
                                'is-checked': checked,
                                [`qa-${qaOverride}`]: qaOverride,
                            })}
                            htmlFor={id}>
                                {appearance === 'base-panel' ? <React.Fragment>{label}</React.Fragment>
                                : <React.Fragment>
                            <h2
                                className={classNames({
                                    'cmds-g-visuallyhidden': label && !heading && hideLabel,
                                    'cmds-choice-heading': true,
                                })}
                            >
                                {heading ? heading : label}
                            </h2>
                            {heading && label &&
                                <p
                                    className={classNames({
                                        'cmds-g-visuallyhidden': hideLabel,
                                        'cmds-choice-description': true,
                                    })}
                                >
                                    {label}
                                </p>
                            }
                            </React.Fragment> }
                        </label>
                        {appearance !== 'base-panel' && showPanelIcon(version, appearance, type, checked)}
                    </React.Fragment>
                ) : (
                    <div className="cmds-choice__inner">
                        <input
                            {...inputProps}
                            aria-label={ariaLabel || (label as string)}
                            autoFocus={autoFocus}
                            checked={checked}
                            className={classNames({
                                'cmds-choice-input': true,
                                [`cmds-choice-input--${type}`]: true,
                                'is-disabled': disabled,
                                [`qa-input-${id}`]: true,
                            })}
                            disabled={disabled}
                            id={id}
                            name={name}
                            type={type}
                        />
                        <div
                            className={classNames({
                                'cmds-choice-styled': true,
                                [`cmds-choice-styled--${type}`]: true,
                                'is-indeterminate': isIndeterminate,
                            })}>
                            <div className="cmds-choice-styled__inner" />
                        </div>
                        <label
                            className={classNames(
                                {
                                    'cmds-g-visuallyhidden': hideLabel,
                                    [`qa-choice-label-${id}`]: true,
                                },
                                'cmds-choice-label cmds-g-break-word'
                            )}
                            htmlFor={id}>
                            {label}
                        </label>
                    </div>
                )}
            </div>
        );
    }
}

export {Choice};
