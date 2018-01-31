import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Icon} from '../Icon';
import './TickIcon.scss';

/* eslint-disable max-len */
class TickIcon extends PureComponent {
    static propTypes = {
        /** Adds a base styling to the progress bar */
        isActive: PropTypes.bool.isRequired,
    };

    static defaultProps = {
        isActive: false,
    };

    render() {
        const {className, isActive, ...props} = this.props;

        const classList = classNames(
            {
                'is-active': isActive,
            },
            className
        );

        return (
            <Icon {...props}
                className={classList}
                viewBox="0 0 54 54"
            >
                <circle className="cmds-icon-tick__path cmds-icon-tick__circle"
                    cx="27"
                    cy="27"
                    fill="none"
                    r="25"
                />
                <path className="cmds-icon-tick__path cmds-icon-tick__check"
                    d="M14.1 27.2l7.1 7.2 16.7-16.8"
                    fill="none"
                />
            </Icon>
        );
    }
}

export {TickIcon};
/* eslint-disable max-len */
