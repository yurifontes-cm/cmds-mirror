import React from 'react';
import {
    TooltipOffsetStyle,
    TooltipDirectionDictionary,
    ArrowDirectionDictionary,
    Position,
} from './TooltipControlled.types';

/**
 * Generates inline styles to offset the component
 * @param integer for offset value
 * @param string for the position of the component
 */
export const generateTooltipOffset = ({offset, position}: TooltipOffsetStyle) => {
    const getPositionDirection = () => {
        if (!offset) {
            return {};
        }

        const tooltipDirection: TooltipDirectionDictionary = {
            'bottom-center': {left: [`${offset}px`]},
            'top-center': {left: [`${offset}px`]},
            'top-left': {right: [`${offset}px`]},
            'bottom-left': {right: [`${offset}px`]},
            'bottom-right': {left: [`${offset}px`]},
            'top-right': {left: [`${offset}px`]},
            'left-middle': {top: [`calc(50% + ${offset}px)`]},
            'right-middle': {top: [`calc(50% + ${offset}px)`]},
        };

        return tooltipDirection[position] || {};
    };

    const offsetStyleMap = getPositionDirection();

    const tooltipStyles = {...offsetStyleMap};

    return Object.keys(tooltipStyles).length > 0 ? tooltipStyles : {};
};

/**
 * Returns the position of the arrow for the component
 * @param string for the supplied direction of the component
 * @param boolean for the condition in which the opposing/reverse arrow should be displayed
 */
export const getArrowPosition = (position: Position, showOpposingArrow: boolean) => {
    const arrowDirection: ArrowDirectionDictionary = {
        'top-left': 'bottom-right',
        'top-center': 'bottom-center',
        'top-right': 'bottom-left',
        'bottom-left': 'top-right',
        'bottom-center': 'top-center',
        'bottom-right': 'top-left',
        'left-middle': 'right-middle',
        'right-middle': 'left-middle',
    };

    const opposingArrowDirection: ArrowDirectionDictionary = {
        'top-left': 'top-right',
        'top-center': 'top-center',
        'top-right': 'top-left',
        'bottom-left': 'bottom-right',
        'bottom-center': 'bottom-center',
        'bottom-right': 'bottom-left',
        'left-middle': 'left-middle',
        'right-middle': 'right-middle',
    };

    if (showOpposingArrow) {
        return opposingArrowDirection[position];
    }

    return arrowDirection[position];
};
