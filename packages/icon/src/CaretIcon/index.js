import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

/* eslint-disable max-len */
class CaretIcon extends PureComponent {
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
                viewBox="0 0 10 14"
            >
                <path
                    d="M4.95 4.07L2.12 1.244c-.39-.39-1.023-.39-1.413 0-.39.39-.39 1.024 0 1.414L3.95 5.9c.187.187.44.292.707.292h.585c.266 0 .52-.105.708-.292l3.242-3.243c.39-.39.39-1.024 0-1.414-.39-.39-1.024-.39-1.414 0L4.95 4.07z"
                    fill={color}
                    fillRule="evenodd"
                    transform="translate(0 4)"
                />
            </svg>
        );
    }
}

export {CaretIcon};
/* eslint-disable max-len */
