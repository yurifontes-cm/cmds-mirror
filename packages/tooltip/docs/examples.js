import React from 'react';
import {TooltipStyles} from './TooltipStyles';
import tooltipStylesSrc from '!raw-loader!./TooltipStyles.js';
import {TooltipPosition} from './TooltipPosition';
import tooltipPositionSrc from '!raw-loader!./TooltipPosition.js';
import {TooltipWidth} from './TooltipWidth';
import tooltipWidthSrc from '!raw-loader!./TooltipWidth.js';

export const examples = [
    {
        title: 'Tooltip styles',
        render: TooltipStyles,
        source: tooltipStylesSrc,
    },
    {
        title: 'Tooltip position',
        render: TooltipPosition,
        source: tooltipPositionSrc,
    },
    {
        title: 'Tooltip width',
        render: TooltipWidth,
        source: tooltipWidthSrc,
    },
];
