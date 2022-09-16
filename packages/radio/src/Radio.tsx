import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Radio.scss';

interface RadioProps {
    ariaLabel?: string;
    autoFocus?: boolean;
    checked?: boolean;
    disabled?: boolean;
    defaultChecked?: boolean;
    hideLabel?: boolean;
    id: string;
    label: React.ReactNode;
    required?: boolean;
    onChange: (event: React.FormEvent<HTMLInputElement>) => void;
    name: string;
    qaOverride?: string;
}

class Radio extends PureComponent<RadioProps, {}> {
    static propTypes = {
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
         * Visually hides the label.
         */
        hideLabel: PropTypes.bool,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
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
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
         */
        qaOverride: PropTypes.string,
    };

    static defaultProps = {
        disabled: false,
        hideLabel: false,
    };

    render() {
        const {
            ariaLabel,
            autoFocus,
            disabled,
            hideLabel,
            id,
            label,
            name,
            required,
            type,
            qaOverride,
            checked,
            ...inputProps
        } = this.props;

        return (
            <div
                className={classNames({
                    [`cmds-choice`]: true,
                    [`cmds-choice--none`]: true,
                })}>
                    <div className="cmds-choice__inner">
                        <input
                            {...inputProps}
                            aria-label={ariaLabel || (label as string)}
                            autoFocus={autoFocus}
                            checked={checked}
                            className={classNames({
                                'cmds-choice-input': true,
                                [`cmds-choice-input--radio`]: true,
                                'is-disabled': disabled,
                                [`qa-input-${id}`]: true,
                            })}
                            disabled={disabled}
                            id={id}
                            name={name}
                            type="radio"
                        />
                        <div
                            className={classNames({
                                'cmds-choice-styled': true,
                                [`cmds-choice-styled--radio`]: true,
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
            </div>
        );
    }
}

export {Radio};
