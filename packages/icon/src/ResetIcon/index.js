import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

/* eslint-disable max-len */
class ResetIcon extends PureComponent {
    static propTypes = {
        /** Allows you to extend the classes of the icon */
        className: PropTypes.string,
        /** Allows you to override the existing behaviour of currentColor */
        color: PropTypes.string,
        /**  Allows you to choose one of the sizes: 8, 16, 24, 32, 64 for the Icon. */
        size: PropTypes.string,
    };
    render() {
        const {size = '16', color = 'currentColor', className} = this.props;

        return (
            <svg
                aria-hidden="true"
                className={classNames(
                    'cmds-icon',
                    {
                        [`cmds-icon--size-${size}`]: true,
                    },
                    className
                )}
                viewBox="0 0 10 10"
            >
                <path
                    d="M10 4H8.34A3.48 3.48 0 0 0 6.2 1.71L6 1.66V0H4v1.65A3.49 3.49 0 0 0 1.71 3.8V4H0v2h1.66A3.48 3.48 0 0 0 3.8 8.29l.2.05V10h2V8.35A3.49 3.49 0 0 0 8.29 6.2V6H10zM6.88 5.68a2 2 0 1 1-.07-1.53 2 2 0 0 1 .07 1.53z"
                    fill={color}
                />
            </svg>
        );
    }
}

export {ResetIcon};
/* eslint-disable max-len */
