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
        /** Adds a name to `<label>` */
        labelName: PropTypes.string.isRequired,
        /** Adds a label of the toggle button */
        title: PropTypes.string,
    };

    static defaultProps = {
        id: uuid.v4(),
    }

    constructor(props, context) {
        super(props, context);

        this.state = {
            inputAriaLabel: this.defaultChecked ? 'On' : 'Off',
        };
    }

    updateAriaLabel = () => {
        this.setState({
            inputAriaLabel: (this.state.inputAriaLabel === 'Off') ? 'On' : 'Off',
        });
    };

    render() {
        const {
            children,
            defaultChecked,
            id,
            labelName,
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
                                name={labelName}
                                type="checkbox"
                                aria-label={this.state.inputAriaLabel}
                                onChange={this.updateAriaLabel}
                            />
                            <label className="c-toggle__label" htmlFor={id}>
                                <span className="c-toggle__text c-toggle__on">On</span>
                                <span className="c-toggle__text c-toggle__off">Off</span>
                            </label>
                        </div>
                    </div>
                </fieldset>
            </div>
        )
    }
};

export { Toggle };
