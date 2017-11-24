import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import uuid from 'uuid';
import classNames from 'classnames';
import './Input.scss';

class Input extends PureComponent {
    static propTypes = {
        /** Allows the user to extend the classes of the input */
        className: PropTypes.string,
        /** Visually hides the label */
        hideLabel: PropTypes.bool,
        /** Allows you to override the id */
        id: PropTypes.string,
        /** Allows the input to become focused */
        isFocused: PropTypes.bool,
        /**  Provides a label for the input. */
        label: PropTypes.string,
        /** Allows setting the type */
        type: PropTypes.string,
    };

    static defaultProps = {
        id: uuid.v4(),
        maxLength: '255',
        type: 'text',
    };

    render() {
        const {hideLabel, id, isFocused, type, label, maxLength, ...props} = this.props;

        const ref = {
            ref: isFocused ?
                input => {
                    if (isFocused && input) {
                        input.focus();
                    }
                } :
                null,
        };

        return (
            <div>
                <label
                    className={classNames({
                        'cmds-label': true,
                        'cmds-label--hidden': hideLabel,
                    })}
                    htmlFor={id}
                >
                    {label}
                </label>
                <input
                    className={classNames({
                        'cmds-input': true,
                    })}
                    id={id}
                    maxLength={maxLength}
                    type={type}
                    {...ref}
                    {...props}
                />
            </div>
        );
    }
}

export {Input};
