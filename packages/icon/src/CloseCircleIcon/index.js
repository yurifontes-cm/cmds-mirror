import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

/* eslint-disable max-len */
class CloseCircleIcon extends PureComponent {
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
                viewBox="4 4 34 34"
            >
                <g fill="none"
                    fillRule="nonzero"
                    transform="translate(1 1)"
                >
                    <circle cx="20"
                        cy="20"
                        fill="transparent"
                        r="16"
                        stroke={color}
                    />
                    <path
                        d="M21.0496645 20.44214884l4.51326-4.51325996c.1678473-.16784733.1678473-.43995477 0-.60751567-.1678473-.1678473-.4396684-.1678473-.6075157 0l-4.51325996 4.51326-4.51325996-4.51325997c-.16784733-.16784732-.43966834-.16784732-.60751567 0-.1678473.1675609-.1678473.43966835 0 .60751568l4.51326 4.51325997-4.51325997 4.51325997c-.16784732.1678473-.16784732.4399548 0 .6075157.08392367.0839236.19391237.1257423.30390106.1257423.1099887 0 .21997737-.0418187.30390104-.1257423l4.51297354-4.51326 4.51325997 4.51326c.0839237.0839236.1939124.1257423.3039011.1257423.1099887 0 .2199773-.0418187.303901-.1257423.1678473-.1675609.1678473-.4396684 0-.6075157l-4.5135464-4.51325996z"
                        fill={color}
                        fillRule="nonzero"
                    />
                </g>
            </svg>
        );
    }
}

export {CloseCircleIcon};
/* eslint-disable max-len */
