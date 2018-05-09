import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import uuid from 'uuid';
import './Toggle.scss';

/**
 * Write your component purpose here.
 */
class Toggle extends PureComponent {
    static propTypes = {
        /** Adds the checked state */
        defaultChecked: PropTypes.bool,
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

        this.inputStates = {
            On: 'On',
            Off: 'Off',
        };

        this.state = {
            inputAriaLabel: this.defaultChecked ? this.inputStates.On : this.inputStates.Off,
        };
    }

    updateAriaLabel = () => {
        this.setState({
            inputAriaLabel: (this.state.inputAriaLabel === 'Off') ? this.inputStates.On : this.inputStates.Off,
        });
    };

    render() {
        const {
            children,
            defaultChecked,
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
                            />
                            <label className="c-toggle__label" htmlFor={id}>
                                <span className="c-toggle__text c-toggle__on">{this.inputStates.On}</span>
                                <span className="c-toggle__text c-toggle__off">{this.inputStates.Off}</span>
                            </label>
                        </div>
                    </div>
                </fieldset>
            </div>
        )
    }
};

export { Toggle };
