import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';

import classNames from 'classnames';

/* eslint-disable max-len */
class AddIcon extends PureComponent {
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
                <path d="M10 4H6V0H4v4H0v2h4v4h2V6h4V4z"
                    fill={color}
                />
            </svg>
        );
    }
}

export {AddIcon};
/* eslint-disable max-len */
