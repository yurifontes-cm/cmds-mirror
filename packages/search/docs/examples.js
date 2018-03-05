import React from 'react';
import {SearchExamples} from './SearchExamples';
import SearchExamplesSrc from '!raw-loader!./SearchExamples.js';

export const examples = [
    {
        title: 'Search box',
        render: SearchExamples,
        source: SearchExamplesSrc,
    },
];
