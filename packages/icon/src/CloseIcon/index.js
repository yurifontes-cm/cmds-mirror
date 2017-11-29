import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import {Icon} from '../Icon';

/* eslint-disable max-len */
class CloseIcon extends PureComponent {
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
                viewBox="0 0 512 512"
            >
                <path
                    d="M437.5 386.6L306.9 256l130.6-130.6c14.1-14.1 14.1-36.8 0-50.9-14.1-14.1-36.8-14.1-50.9 0L256 205.1 125.4 74.5c-14.1-14.1-36.8-14.1-50.9 0-14.1 14.1-14.1 36.8 0 50.9L205.1 256 74.5 386.6c-14.1 14.1-14.1 36.8 0 50.9 14.1 14.1 36.8 14.1 50.9 0L256 306.9l130.6 130.6c14.1 14.1 36.8 14.1 50.9 0 14-14.1 14-36.9 0-50.9z"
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

export {CloseIcon};
/* eslint-disable max-len */
