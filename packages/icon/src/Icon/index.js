import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Icon.scss';

/**
 * Icon package which contains base 'Icon' component and other importable premade icon components.
 */
class Icon extends PureComponent {
    static propTypes = {
        /** Allows extension of classnames */
        className: PropTypes.string,
        /** Allows you to override the existing behaviour of currentColor */
        color: PropTypes.string,
        /** String to describe the Icon */
        label: PropTypes.string,
        /** Allows you to choose one of the sizes: 8, 16, 24, 32, 64 for the Icon. */
        size: PropTypes.oneOf(['8', '16', '24', '28', '32', '64']),
        /** SVG viewbox */
        viewBox: PropTypes.string,
        /** Custom SVG content for icon, optional. */
        // svgContent: PropTypes.func,
    };

    static defaultProps = {
        color: 'currentColor',
        size: '16',
    };

    render() {
        const {className, color, label, size, viewBox, children} = this.props;

        return (
            <svg
                aria-hidden="true"
                aria-label={label}
                className={classNames('cmds-icon', {
                    [`cmds-icon--size-${size}`]: true,
                }, className)}
                focusable="false"
                fill={color}
                viewBox={viewBox}
            >
                {children}
            </svg>
        );
    }
}

export {Icon};
