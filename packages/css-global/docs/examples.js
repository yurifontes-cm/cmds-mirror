import React from 'react';
import {GridLayout} from './GridLayout';
import GridLayoutSrc from './GridLayout.js?raw';
import {FixedHeaderLayout} from './FixedHeaderLayout';
import FixedHeaderLayoutSrc from './FixedHeaderLayout.js?raw';

export const examples = [
    {
        title: 'Grid Layout',
        render: GridLayout,
        source: GridLayoutSrc,
    },
    {
        title: 'Fixed Header Layout',
        render: FixedHeaderLayout,
        source: FixedHeaderLayoutSrc,
    },
];
