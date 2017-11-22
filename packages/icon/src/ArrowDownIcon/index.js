import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

/* eslint-disable max-len */
class ArrowDownIcon extends PureComponent {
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
                viewBox="0 0 8 4"
            >
                <path d="M0 0l4 4 4-4"
                    fill={color}
                    fillRule="evenodd"
                />
            </svg>
        );
    }
}

export {ArrowDownIcon};
/* eslint-disable max-len */
