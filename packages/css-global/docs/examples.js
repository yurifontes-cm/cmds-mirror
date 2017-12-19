import React from 'react';
import {GridLayout} from './GridLayout';
import GridLayoutSrc from '!raw-loader!./GridLayout.js';
import {FixedHeaderLayout} from './FixedHeaderLayout';
import FixedHeaderLayoutSrc from '!raw-loader!./FixedHeaderLayout.js';
import {SpacingInner} from './SpacingInner';
import SpacingInnerSrc from '!raw-loader!./SpacingInner.js';
import {SpacingOuter} from './SpacingOuter';
import SpacingOuterSrc from '!raw-loader!./SpacingOuter.js';
import {SpacingAuto} from './SpacingAuto';
import SpacingAutoSrc from '!raw-loader!./SpacingAuto.js';
import {Heading} from './Heading';
import HeadingSrc from '!raw-loader!./Heading.js';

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
    {
        title: 'Spacing Inner',
        render: SpacingInner,
        source: SpacingInnerSrc,
    },
    {
        title: 'Spacing Outer',
        render: SpacingOuter,
        source: SpacingOuterSrc,
    },
    {
        title: 'Spacing Auto',
        render: SpacingAuto,
        source: SpacingAutoSrc,
    },
    {
        title: 'Heading',
        render: Heading,
        source: HeadingSrc,
    },
];
