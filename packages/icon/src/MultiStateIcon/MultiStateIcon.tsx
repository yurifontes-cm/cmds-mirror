import React from 'react';
import classNames from 'classnames';
import {Icon, BaseIconProps} from '../Icon';
import {StarIcon} from './StarIcon';
import {StarIconFilled} from './StarIconFilled';
import {TickIcon} from './TickIcon';
import './MultiStateIcon.scss';

interface Props extends BaseIconProps {
    state: 'active' | 'inactive' | 'disabled';
    symbol: 'star' | 'tick';
}

const MultiStateIcon = (({
    state,
    symbol,
    ...props
}: Props) => {

    const classList = classNames(
        {
            'cmds-multi-state-icon': true,
            [`cmds-multi-state-icon--state-${state}`]: true,
        }
    );

    const iconOutput = {
        star: {
            active: {
                icon: <StarIconFilled />,
                viewBox: `0 0 16 16`,
                color: `#fb911b`, // $cmds-g-color-status-warning or orange-400
            },
            inactive: {
                icon: <StarIcon />,
                viewBox: `-2 -2 410 410`,
                color: `#bebec2`, // $cmds-g-color-grey-medium
            },
            disabled: {
                icon: <StarIcon />,
                viewBox: `-2 -2 410 410`,
                color: `#d2d7df`, // $cmds-g-color-disabled or grey-300
            }
        },
        tick: {
            active: {
                icon: <TickIcon />,
                viewBox: `0 0 54 54`,
            },
            inactive: {
                icon: <TickIcon />,
                viewBox: `0 0 54 54`,
            },
            disabled: {
                icon: <TickIcon />,
                viewBox: `0 0 54 54`,
            }
        }
    }

    const iconSymbol = iconOutput[symbol];

    const iconState = iconSymbol[state];

    const {icon: displayIcon, viewBox, color} = iconState;

    return (
        <span className={classList}>
            <Icon
                viewBox={viewBox}
                color={color}
            >
                {displayIcon}
            </Icon>
        </span>
    );

});

export {MultiStateIcon};