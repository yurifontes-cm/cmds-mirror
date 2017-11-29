import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import {Icon} from '../Icon';

/* eslint-disable max-len */
class ArrowDownIcon extends PureComponent {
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
                viewBox="0 0 8 4"
            >
                <path d="M0 0l4 4 4-4"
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

export {ArrowDownIcon};
/* eslint-disable max-len */
