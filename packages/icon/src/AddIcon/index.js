import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import {Icon} from '../Icon';

/* eslint-disable max-len */
class AddIcon extends PureComponent {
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
                viewBox="0 0 10 10"
            >
                <path d="M10 4H6V0H4v4H0v2h4v4h2V6h4V4z" />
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

export {AddIcon};
/* eslint-disable max-len */
