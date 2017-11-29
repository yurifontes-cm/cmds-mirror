import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import {Icon} from '../Icon';

/* eslint-disable max-len */
class ArrowRightIcon extends PureComponent {
    static propTypes = {
        /** Allows you to override the existing behaviour of currentColor */
        color: PropTypes.string,
        /** String to describe the Icon */
        label: PropTypes.string,
        /** onClick handler for the icon element */
        onClick: PropTypes.func,
        /** Allows you to choose one of the sizes: 8, 16, 24, 32, 64 for the Icon. */
        size: PropTypes.oneOf(['8', '16', '24', '32', '64']),
    };
    renderContent = () => {
        return (
            <svg aria-hidden="true"
                viewBox="0 0 14 12"
            >
                <path
                    d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                    fillRule="evenodd"
                />
            </svg>
        );
    };

    render() {
        const {size, color, label, onClick} = this.props;

        return (<Icon svgContent={this.renderContent}
            {...{color, label, onClick, size}}
        />);
    }
}

export {ArrowRightIcon};
/* eslint-disable max-len */
