import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import uuid from 'uuid';
import './Toggle.scss';

const isNullOrUndefined = value => value === null || value === undefined;

const inputStates = {
    On: 'On',
    Off: 'Off',
};

/**
 * A toggle with two options. One of the options is always selected and the user can switch between the two options.
 */
 class Toggle extends PureComponent {
    static propTypes = {
        /** Signals that the toggle is in a checked state. */
        checked: PropTypes.bool,
        /** customID, otherwise it will randomly generate */
        id: PropTypes.string,
        /** Adds a name to checkbox */
        inputName: PropTypes.string.isRequired,
        /** Adds a label of the toggle button */
        title: PropTypes.string,
    };

    static defaultProps = {
        id: uuid.v4(),
    }

    constructor(props, context) {
        super(props, context);

        this.state = {
            inputAriaLabel: this.checked ? inputStates.On : inputStates.Off,
        };
    }

    updateAriaLabel = () => {
        this.setState({
            inputAriaLabel: (this.state.inputAriaLabel === 'Off') ? inputStates.On : inputStates.Off,
        });
    };

    render() {
        const conditionalProps = {
            ...(!isNullOrUndefined(checked) ? {checked} : {}),
        };

        const {
            children,
            checked,
            id,
            inputName,
            title,
            ...props,
        } = this.props;

        return (
            <div className="c-toggle">
                <fieldset>
                    <div className="c-toggle__container">
                        <legend>{title}</legend>
                        <div className="c-toggle__box">
                            <input
                                className="cmds-g-visuallyhidden c-toggle__checkbox"
                                id={id}
                                name={inputName}
                                type="checkbox"
                                aria-label={this.state.inputAriaLabel}
                                onChange={this.updateAriaLabel}
                                {...conditionalProps}
                            />
                            <label className="c-toggle__label" htmlFor={id}>
                                <span className="c-toggle__text c-toggle__on">{inputStates.On}</span>
                                <span className="c-toggle__text c-toggle__off">{inputStates.Off}</span>
                            </label>
                        </div>
                    </div>
                </fieldset>
            </div>
        )
    }
};

export { Toggle };
