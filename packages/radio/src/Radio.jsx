import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Radio.scss';

class Radio extends PureComponent {
    static propTypes = {
        /**
         * Signals that the radio button is checked.
         */
        checked: PropTypes.bool,
        /**
         * Allows the user to extend the classes of the input.
         */
        className: PropTypes.string,
        /**
         * Adds text under a radio button to further explain its purpose.
         */
        description: PropTypes.string,
        /**
         * Signals that the radio button is disabled.
         */
        disabled: PropTypes.bool,
        /**
         * Allows you to specify an id (will override the default).
         */
        id: PropTypes.string,
        /**
         * Signals that the input is in an invalid state.
         */
        isInvalid: PropTypes.bool,
        /**
         * A label that clearly describes a radio button.
         */
        label: PropTypes.string.isRequired,
        /**
         * Identifier for a radio button. Radio buttons in the same group must have the same name.
         */
        name: PropTypes.string,
        /**
         * Signals that the radio button is required.
         */
        required: PropTypes.string,
    };

    static defaultProps = {
        label: 'label',
        type: 'radio',
    }

    constructor(props) {
        super(props);
    }

    render() {
        const {
            checked,
            description,
            disabled,
            errorMessage,
            id,
            isInvalid,
            label,
            required,
            type,
        } = this.props;

        return (
            <div className="cmds-radio">
                <label
                    className={classNames({
                        'cmds-radio-label': true,
                    })}
                    htmlFor={id}
                >
                    {label}
                </label>
                <input
                    aria-describedby={description || isInvalid ? `${id}-helper` : null}
                    aria-invalid={isInvalid || null}
                    aria-required={required}
                    checked={checked}
                    className={classNames({
                        'cmds-radio-control': true,
                        'is-invalid': isInvalid,
                    })}
                    disabled={disabled}
                    id={id}
                    name={this.props.name}
                    required={required}
                    type={type}
                />
                {Boolean(description || isInvalid) && (
                    <div
                        className={classNames({
                            'cmds-radio-help-text': true,
                            'cmds-radio-help-text--error': isInvalid,
                        })}
                        id={`${id}-helper`}
                    >
                        {isInvalid ? errorMessage : description}
                    </div>
                )}
            </div>
        );
    }
}

export {Radio};
