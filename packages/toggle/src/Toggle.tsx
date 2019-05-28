import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import './Toggle.scss';
import {isNil} from '@cm-utils/is-nil';
import classNames from 'classnames';

interface Props {
    className?: string;
    checked?: boolean;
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

/**
 * A toggle with two options. One of the options is always selected and the user can switch between the two options.
 */
class Toggle extends PureComponent<Props> {
    static propTypes = {
        /** Signals that the toggle is in a checked state. */
        checked: PropTypes.bool,
        /** Allows the user to extend the classes of the component */
        className: PropTypes.string,
        /** Visually hides the label */
        hideLabel: PropTypes.bool,
        /** A unique identifier for the component. */
        id: PropTypes.string.isRequired,
        /** Adds a label of the toggle button */
        label: PropTypes.string,
        /** Adds a name to checkbox */
        name: PropTypes.string.isRequired,
        /** On click event listener for the checkbox */
        onClick: PropTypes.func,
        /** On change event listener for the checkbox */
        onChange: PropTypes.func,
    };

    static defaultProps = {
        onClick: () => {},
        onChange: () => {},
    };

    render() {
        const {className, onClick, onChange, checked, id, label, hideLabel, ...props} = this.props;

        const conditionalProps = {
            ...(!isNil(checked) ? {checked} : {}),
        };

        return (
            <div
                className={classNames(
                    {
                        'cmds-toggle': true,
                    },
                    className
                )}>
                <fieldset>
                    <div className="cmds-toggle__container">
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
                                id={id}
                                name={name}
                                onChange={onChange}
                                onClick={onClick}
                                type="checkbox"
                                {...props}
                                {...conditionalProps}
                            />
                            <label className="cmds-toggle__label qa-toggle-label" htmlFor={id}>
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
