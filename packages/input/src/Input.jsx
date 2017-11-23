import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import uuid from 'uuid';
import './Input.scss';

class Input extends PureComponent {
    static propTypes = {
        /** Allows you to override the id */
        id: PropTypes.string,
        /**  Provides a label for the input. */
        label: PropTypes.string,
    };

    static defaultProps = {
        id: uuid.v4(),
        maxLength: '255',
    };

    render() {
        const {
            id,
            label,
            maxLength,
        } = this.props;

        return (
            <div>
                <label className="label class"
                    htmlFor={id}
                >
                    {label}
                </label>
                <input
                    className="input class"
                    maxLength={maxLength}
                />
            </div>
        );
    }
}

export {Input};
