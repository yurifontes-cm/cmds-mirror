import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './TickIcon.scss';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    isActive: boolean;
    size: IconSize;
}

/* eslint-disable max-len */
class TickIcon extends PureComponent<Props> {
    static propTypes = {
        isActive: PropTypes.bool,
    };

    static defaultProps = {
        isActive: true,
    };

    render() {
        const {isActive, ...props} = this.props;

        const {color = 'currentColor'} = this.props;

        const classList = classNames(
            {
                'cmds-icon-wrapper': true,
                'cmds-icon-wrapper--tick': true,
                'is-active': isActive,
            }
        );

        return (
            <span className={classList}>
                <Icon {...props} viewBox="0 0 54 54">
                    <circle
                        stroke={color}
                        className="cmds-icon-tick__path cmds-icon-tick__circle"
                        cx="27"
                        cy="27"
                        fill="none"
                        r="25"
                    />
                    <path
                        stroke={color}
                        className="cmds-icon-tick__path cmds-icon-tick__check"
                        d="M14.1 27.2l7.1 7.2 16.7-16.8"
                        fill="none"
                    />
                </Icon>
            </span>
        );
    }
}

export {TickIcon};
/* eslint-disable max-len */
