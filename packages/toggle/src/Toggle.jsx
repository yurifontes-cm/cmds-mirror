import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import uuid from 'uuid';
import './Toggle.scss';
import {isNil} from '@cm-utils/is-nil';
import classNames from 'classnames';

const inputStates = {
    On: 'On',
    Off: 'Off',
};

/**
 * A toggle with two options. One of the options is always selected and the user can switch between the two options.
 */
class Toggle extends PureComponent {
    static propTypes = {
        /** Extensible class name. */
        className: PropTypes.string,
        /** Signals that the toggle is in a checked state. */
        checked: PropTypes.bool,
        /** customID, otherwise it will randomly generate */
        id: PropTypes.string,
        /** Adds a name to checkbox */
        name: PropTypes.string.isRequired,
        /** On change event listener for the checkbox */
        onChange: PropTypes.func,
        /** Adds a label of the toggle button */
        title: PropTypes.string,
    };

    static defaultProps = {
        id: uuid.v4(),
    };

    constructor() {
        super();

        this.state = {
            inputAriaLabel: this.checked ? inputStates.On : inputStates.Off,
        };
    }

    changeCheckboxState = event => {
        const {onChange} = this.props;

        onChange(event);

        this.setState(() => {
            return {
                inputAriaLabel: this.state.inputAriaLabel === 'Off' ? inputStates.On : inputStates.Off,
            };
        });
    };

    render() {
        const {children, className, checked, id, inputName, title, ...props} = this.props;
        const {inputAriaLabel} = this.state;

        const conditionalProps = {
            ...(!isNil(checked) ? {checked} : {}),
        };

        return (
            <div className={classNames({
                'c-toggle': true,
            }, className)}>
                <fieldset>
                    <div className="c-toggle__container">
                        <legend>{title}</legend>
                        <div className="c-toggle__box">
                            <input
                                {...props}
                                {...conditionalProps}
                                aria-label={inputAriaLabel}
                                className={classNames({
                                    'cmds-g-visuallyhidden': true,
                                    'c-toggle__checkbox': true,
                                    [`qa-input-${id}`]: true,
                                })}
                                id={id}
                                name={name}
                                onChange={this.changeCheckboxState}
                                type="checkbox"
                            />
                            <label className="c-toggle__label"
                                htmlFor={id}>
                                <span className="c-toggle__text c-toggle__on">{inputStates.On}</span>
                                <span className="c-toggle__text c-toggle__off">{inputStates.Off}</span>
                            </label>
                        </div>
                    </div>
                </fieldset>
            </div>
        );
    }
}

export {Toggle};
