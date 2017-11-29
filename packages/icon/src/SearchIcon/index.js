import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import {Icon} from '../Icon';
import classNames from 'classnames';

/* eslint-disable max-len */
class SearchIcon extends PureComponent {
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
                viewBox="0 0 32 32"
            >
                <path
                    d="M24 23.543l-4.356-4.356c.875-1.168 1.4-2.614 1.4-4.186 0-3.865-3.135-7-7-7s-7 3.135-7 7 3.133 7 7 7c1.57 0 3.017-.524 4.185-1.398l4.355 4.356L24 23.543zM9.043 15c0-2.757 2.243-5 5-5s5 2.243 5 5-2.243 5-5 5-5-2.243-5-5z"
                    fillRule="evenodd"
                />
            </svg>
        );
    };

    render() {
        const {size = '16', color = 'currentColor', label, onClick} = this.props;

        return (<Icon svgContent={this.renderContent}
            {...{color, label, onClick, size}}
        />);
    }
}

export {SearchIcon};
/* eslint-disable max-len */
