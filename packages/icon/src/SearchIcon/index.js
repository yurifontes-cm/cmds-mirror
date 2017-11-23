import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import '../Icon.scss';

/* eslint-disable max-len */
class SearchIcon extends PureComponent {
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
                viewBox="0 0 32 32"
            >
                <path
                    d="M24 23.543l-4.356-4.356c.875-1.168 1.4-2.614 1.4-4.186 0-3.865-3.135-7-7-7s-7 3.135-7 7 3.133 7 7 7c1.57 0 3.017-.524 4.185-1.398l4.355 4.356L24 23.543zM9.043 15c0-2.757 2.243-5 5-5s5 2.243 5 5-2.243 5-5 5-5-2.243-5-5z"
                    fill={color}
                    fillRule="evenodd"
                />
            </svg>
        );
    }
}

export {SearchIcon};
/* eslint-disable max-len */
