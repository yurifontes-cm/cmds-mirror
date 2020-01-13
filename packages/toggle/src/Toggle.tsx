import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import './Toggle.scss';
import {isNil} from '@cm-utils/is-nil';
import classNames from 'classnames';

interface Props {
    checked?: boolean;
    disabled?: boolean;
    id: string;
    name: string;
    onClick: (event: React.FormEvent<HTMLInputElement>) => void;
    onChange: () => void;
    label: string;
    hideLabel?: boolean;
}

const inputStates = {
    On: 'On',
    Off: 'Off',
};

class Toggle extends PureComponent<Props> {
    static propTypes = {
        /** Signals that the toggle is on or off. */
        checked: PropTypes.bool,
        /** Signals that the component is disabled. **/
        disabled: PropTypes.bool,
        /** Visually hides the label */
        hideLabel: PropTypes.bool,
        /** A unique identifier for the component. */
        id: PropTypes.string.isRequired,
        /** Provides a label for the component. Hide with `hideLabel`. */
        label: PropTypes.string.isRequired,
        /** On click event listener for the toggle */
        onClick: PropTypes.func,
        /** On change event listener for the toggle */
        onChange: PropTypes.func,
    };

    static defaultProps = {
        onClick: () => {},
        onChange: () => {},
    };

    render() {
        const {onClick, onChange, checked, disabled, id, label, hideLabel, ...props} = this.props;

        const conditionalProps = {
            ...(!isNil(checked) ? {checked} : {}),
        };

        return (
            <div
                className={classNames(
                    {
                        'cmds-toggle': true,
                        'is-disabled': disabled,
                    }
                )}>
                <fieldset>
                    <div className="cmds-toggle__inner">
                        <legend
                            className={classNames(
                                {
                                    'cmds-g-visuallyhidden': hideLabel,
                                },
                                'qa-toggle-legend cmds-toggle-label'
                            )}>
                            {label}
                        </legend>
                        <div className="cmds-toggle__box">
                            <input
                                aria-label={checked ? inputStates.On : inputStates.Off}
                                className={classNames({
                                    'cmds-g-visuallyhidden': true,
                                    'cmds-toggle__checkbox': true,
                                    [`qa-input-${id}`]: true,
                                })}
                                disabled={disabled}
                                id={id}
                                name={id}
                                onChange={onChange}
                                onClick={onClick}
                                type="checkbox"
                                {...props}
                                {...conditionalProps}
                            />
                            <label className={`cmds-toggle__label qa-toggle-label-${id}`} htmlFor={id}>
                                <span className="cmds-toggle__text cmds-toggle__on">{inputStates.On}</span>
                                <span className="cmds-toggle__text cmds-toggle__off">{inputStates.Off}</span>
                            </label>
                        </div>
                    </div>
                </fieldset>
            </div>
        );
    }
}

export {Toggle};
