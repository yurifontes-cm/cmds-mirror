import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Icon.scss';

class Icon extends PureComponent {
    static propTypes = {
        /** Allows you to override the existing behaviour of currentColor */
        color: PropTypes.string,
        /** String to describe the Icon */
        label: PropTypes.string,
        /** onClick handler for the icon element */
        onClick: PropTypes.func,
        /** Allows you to choose one of the sizes: 8, 16, 24, 32, 64 for the Icon. */
        size: PropTypes.oneOf(['8', '16', '24', '32', '64']),
        /** Custom SVG content for icon, optional. */
        svgContent: PropTypes.func,
    };

    static defaultProps = {
        color: 'currentColor',
        onClick: () => {},
        size: '16',
    };

    render() {
        const {color, label, onClick, svgContent: SvgContent, size} = this.props;

        return (
            <span
                aria-label={label}
                className={classNames('cmds-icon', {
                    [`cmds-icon--size-${size}`]: true,
                })}
                onClick={onClick}
                role="img"
                style={{fill: color, display: 'inline-block', lineHeight: 0}}
            >
                <SvgContent />
            </span>
        );
    }
}

export {Icon};
