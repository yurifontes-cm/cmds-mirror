import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {CheckIcon} from '@cmds/icon';
import './Choice.scss';

interface ChoiceProps {
    appearance: 'none' | 'list' | 'panel' | 'compact-panel';
    checked?: boolean;
    disabled?: boolean;
    defaultChecked?: boolean;
    heading?: string;
    hideLabel?: boolean;
    id: string;
    isIndeterminate?: boolean;
    label: React.ReactNode;
    required?: boolean;
    onChange: (event: React.FormEvent<HTMLInputElement>) => void;
    name: string;
    type: 'radio' | 'checkbox';
    qaOverride?: string;
}

type State = {
    isIndeterminate: any;
    isChecked: boolean;
};

class Choice extends PureComponent<ChoiceProps, State> {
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
         * Show the indeterminate visual look.
         * If `isIndeterminate` prop is provided, the `defaultChecked` doesn't need to be set.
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
         * Sets the type.
         */
        type: PropTypes.oneOf(['radio', 'checkbox']),
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
         */
        qaOverride: PropTypes.string,
    };

    static defaultProps = {
        appearance: 'none',
        disabled: false,
        hideLabel: false,
        isIndeterminate: false,
        type: 'radio',
    };

    constructor(props: ChoiceProps) {
        super(props);

        this.state = {
            isIndeterminate: false,
            isChecked: false,
        };
    }

    componentDidMount() {
        const {isIndeterminate, defaultChecked = false} = this.props;

        this.setState({
            isIndeterminate,
            isChecked: isIndeterminate ? true : defaultChecked,
        });
    }

    onChange = () => {
        this.setState((prevState) => ({
            isIndeterminate: false,
            isChecked: this.state.isIndeterminate ? true : !prevState.isChecked,
        }));
    };

    render() {
        const {
            appearance,
            checked,
            defaultChecked,
            disabled,
            heading,
            hideLabel,
            id,
            isIndeterminate,
            label,
            name,
            required,
            type,
            qaOverride,
            ...inputProps
        } = this.props;

        const appearanceTypes = {
            none: 'none',
            list: 'list',
            panel: 'panel',
            'compact-panel': 'compact-panel',
        };

        const appearanceType = appearanceTypes[appearance];

        const panelAppearance = appearance === 'panel' || appearance === 'compact-panel';

        // `checked` prop is from `<ChoiceGroup>` and `defaultChecked` is from `<Choice>`
        const checkedStatus = checked || defaultChecked;

        console.log(checkedStatus);

        return (
            <div
                className={classNames({
                    [`cmds-choice`]: true,
                    [`cmds-choice--panel`]: panelAppearance,
                    [`cmds-choice--${appearanceType}`]: appearanceType,
                })}>
                {panelAppearance ? (
                    <React.Fragment>
                        <input
                            {...inputProps}
                            aria-label={heading ? heading : (label as string)}
                            className={classNames(
                                {
                                    'is-disabled': disabled,
                                    [`qa-input-${id}`]: id && !qaOverride,
                                },
                                'cmds-choice-input cmds-g-visuallyhidden'
                            )}
                            disabled={disabled}
                            id={id}
                            name={name}
                            type={type}
                        />
                        <label
                            className={classNames({
                                'cmds-choice-label': true,
                                [`qa-choice-label-${id}`]: id && !qaOverride,
                                [`qa-${qaOverride}`]: qaOverride,
                            })}
                            htmlFor={id}>
                            <h2 className="cmds-choice-heading">{heading ? heading : label}</h2>
                            {heading && label && <p className="cmds-choice-description">{label}</p>}
                        </label>
                        <span className="cmds-choice-icon">
                            <CheckIcon size="16" />
                        </span>
                    </React.Fragment>
                ) : (
                    <div className="cmds-choice__inner">
                        <input
                            {...inputProps}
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
                            checked={isIndeterminate ? this.state.isChecked : checkedStatus}
                            onChange={() => this.onChange()}
                        />
                        <div
                            className={classNames({
                                'cmds-choice-styled': true,
                                [`cmds-choice-styled--${type}`]: true,
                                'is-indeterminate': isIndeterminate && this.state.isIndeterminate,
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
