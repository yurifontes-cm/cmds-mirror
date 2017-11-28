import React from 'react';
import {HeadingStyles} from './HeadingStyles';
import headingStylesSrc from '!raw-loader!./HeadingStyles.js';

export const examples = [
    {
        title: 'Heading Styles',
        render: HeadingStyles,
        source: headingStylesSrc,
    },
];

export const description = () => <div>Heading Styles</div>;

