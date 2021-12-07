import React from 'react';
import classNames from 'classnames';
import {Icon, IconSize, BaseIconProps} from '../Icon';
import {StarIcon} from './StarIcon';
import {StarIconFilled} from './StarIconFilled';
import {TickIcon} from './TickIcon';
import './MultiStateIcon.scss';

interface Props extends BaseIconProps {
    /**
     * Signals if the icon’s SVG is an inline element.
     */
    isInlineBlock?: boolean;
    /**
     * An accessible label to describe the icon.
     */
    label?: string;
    /**
     * Allows you to choose from a number of standard sizes.
     */
    size: IconSize;
    /**
     * The state of the icon. Some icons have animation built in.
     */
    state: 'active' | 'inactive';
    /**
     * The symbol for the icon.
     */
    symbol: 'star' | 'tick';
}

const MultiStateIcon = (({
    isInlineBlock,
    label,
    size,
    state,
    symbol,
}: Props) => {

    const classList = classNames(
        {
            'cmds-multi-state-icon': true,
            [`cmds-multi-state-icon--state-${state}`]: true,
        }
    );

    const iconOutput: {[key: string]: any} = {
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
        },
        tick: {
            active: {
                icon: <TickIcon color="#70a438" />, // $cmds-g-legacy-color-green-600
                viewBox: `0 0 54 54`,
                color: '',
            },
            inactive: {
                icon: <TickIcon />, // $cmds-g-color-text-secondary-medium
                viewBox: `0 0 54 54`,
                color: '',
            },
        },
    }

    const iconSymbol = iconOutput[symbol];

    const iconState = iconSymbol[state];

    const {icon: displayIcon, viewBox, color} = iconState;

    return (
        <span className={classList}>
            <Icon
                color={color}
                isInlineBlock={isInlineBlock}
                label={label}
                size={size}
                viewBox={viewBox}
            >
                {displayIcon}
            </Icon>
        </span>
    );

});

export {MultiStateIcon};