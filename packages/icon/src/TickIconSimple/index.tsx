import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    isActive: boolean;
    size: IconSize;
}

/* eslint-disable max-len */
class TickIconSimple extends PureComponent<Props> {
    static propTypes = {
        /** Adds a base styling to the progress bar */
        isActive: PropTypes.bool.isRequired,
    };

    static defaultProps = {
        isActive: false,
    };

    render() {
        const {isActive, ...props} = this.props;

        const classList = classNames(
            {
                'cmds-icon-wrapper': true,
                'cmds-icon-wrapper--tick': true,
            }
        );

        return (
            <span className={classList}>
                <Icon {...props} viewBox="0 0 28 28">
                    <path
                        transform="translate(-12 -12)"
                        d="M14.1 27.2l7.1 7.2 16.7-16.8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                    />
                </Icon>
            </span>
        );
    }
}

export {TickIconSimple};
/* eslint-disable max-len */
