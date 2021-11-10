import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import './Toggle.scss';
import {isNil} from '@cm-utils/is-nil';
import classNames from 'classnames';

interface Props {
    appearance?: 'slider';
    checked?: boolean;
    disabled?: boolean;
    id: string;
    name: string;
    onClick?: (event?: React.FormEvent<HTMLInputElement | HTMLLegendElement>) => void;
    onChange?: (event?: React.FormEvent<HTMLInputElement>) => void;
    label: string;
    hideLabel?: boolean;
    orientation?: 'default' | 'reversed';
    qaOverride?: string;
    version?: 'legacy' | 'current' | 'next';
}

const inputStates = {
    On: 'On',
    Off: 'Off',
};

class Toggle extends PureComponent<Props> {
    static propTypes = {
        /**
         * Specifies the appearance of the component.
         */
        appearance: PropTypes.oneOf(['slider']),
        /** Signals that the Toggle is on or off. */
        checked: PropTypes.bool,
        /** Signals that the component is disabled. */
        disabled: PropTypes.bool,
        /** Visually hides the label. */
        hideLabel: PropTypes.bool,
        /** A unique identifier for the component. */
        id: PropTypes.string.isRequired,
        /** Provides a label for the component. Hide with `hideLabel`. */
        label: PropTypes.string.isRequired,
        /**
         * A name for the Toggle pertaining to its role in a HTML form. All form elements must have a name.
         */
        name: PropTypes.string.isRequired,
        /** A function that is called when the component is clicked. */
        onClick: PropTypes.func,
        /** A function that is called when a change in the component is detected. */
        onChange: PropTypes.func,
        /**
         * Sets the orientation of the toggle and its label.
         */
        orientation: PropTypes.oneOf(['default', 'reversed']),
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
         */
        qaOverride: PropTypes.string,
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
    };

    static defaultProps = {
        onClick: () => {},
        onChange: () => {},
        version: 'current',
    };

    render() {
        const {appearance, onClick, onChange, checked, disabled, id, label, hideLabel, orientation, qaOverride, version, ...props} = this.props;

        const conditionalProps = {
            ...(!isNil(checked) ? {checked} : {}),
        };

        return (
            <div
                className={classNames(
                    {
                        'cmds-toggle': true,
                        [`cmds-toggle--version-${version}`]: true,
                        'is-disabled': disabled,
                        [`cmds-toggle--${appearance}`]: appearance,
                        [`cmds-toggle--orientation-${orientation}`]: orientation,
                    }
                )}>
                <fieldset>
                    <div className="cmds-toggle__inner">
                        <legend
                            onClick={onClick}
                            className={classNames(
                                {
                                    'cmds-g-visuallyhidden': hideLabel,
                                },
                                'qa-toggle-legend cmds-toggle__legend'
                            )}>
                            {label}
                        </legend>
                        <div className="cmds-toggle__box">
                            <input
                                {...props}
                                {...conditionalProps}
                                aria-label={checked ? inputStates.On : inputStates.Off}
                                className={classNames({
                                    'cmds-g-visuallyhidden': true,
                                    'cmds-toggle__checkbox': true,
                                    [`qa-input-${id}`]: id && !qaOverride,
                                })}
                                disabled={disabled}
                                id={id}
                                name={id}
                                onChange={onChange}
                                onClick={onClick}
                                type="checkbox"
                            />
                            <label
                                className={classNames({
                                'cmds-toggle__label': true,
                                [`qa-toggle-label-${id}`]: id && !qaOverride,
                                [`qa-${qaOverride}`]: qaOverride,

                            })} htmlFor={id}>
                                <span
                                    className={classNames(
                                        {
                                            'cmds-toggle__text': true,
                                            'cmds-toggle__on': true,
                                            'cmds-g-visuallyhidden': appearance === 'slider',
                                        }
                                    )}
                                >
                                    {inputStates.On}
                                </span>
                                <span
                                    className={classNames(
                                        {
                                            'cmds-toggle__text': true,
                                            'cmds-toggle__off': true,
                                            'cmds-g-visuallyhidden': appearance === 'slider',
                                        }
                                    )}
                                >
                                    {inputStates.Off}
                                </span>
                            </label>
                        </div>
                    </div>
                </fieldset>
            </div>
        );
    }
}

export {Toggle};