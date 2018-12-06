import React from 'react';
import {GridLayout} from './GridLayout';
import GridLayoutSrc from '!raw-loader!./GridLayout.js';
import {FixedHeaderLayout} from './FixedHeaderLayout';
import FixedHeaderLayoutSrc from '!raw-loader!./FixedHeaderLayout.js';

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
