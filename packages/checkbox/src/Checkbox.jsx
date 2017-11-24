import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Checkbox.scss';

class Checkbox extends PureComponent {
    static propTypes = {
        /**
         * Adds text under a checkbox control to further explain its purpose.
         */
        description: PropTypes.string,

        disabled: PropTypes.bool,
        /**
         * Sets the error message, dependent on `isInvalid`.
         */
        errorMessage: PropTypes.string,
        /**
         * Visually hides the label.
         */
        hideLabel: PropTypes.bool,
        /**
         * Allows you to specify an id (will override the default).
         */
        id: PropTypes.string,
        /**
         * Signals that the checkbox is checked.
         */
        isChecked: PropTypes.bool,
        /**
         * Signals that the input is in an invalid state.
         */
        isInvalid: PropTypes.bool,
        /**
         * A label that clearly describes a checkbox control.
         */
        label: PropTypes.string.isRequired,
    };

    static defaultProps = {
        label: 'label',
        type: 'checkbox',
    }

    render() {
        const {
            description,
            errorMessage,
            hideLabel,
            id,
            isChecked,
            label,
            type,
        } = this.props;

        return (
            <div>
                <label
                    className={classNames({
                        'cmds-checkbox-label': true,
                        'cmds-checkbox-label--hidden': hideLabel,
                    })}
                    htmlFor={id}
                >
                    {label}
                </label>
                <input
                    aria-describedby={description}
                    className={classNames({
                        'cmds-checkbox': true,
                    })}
                    id={id}
                    type={type}
                />
            </div>
        );
    }
}

export {Checkbox};
