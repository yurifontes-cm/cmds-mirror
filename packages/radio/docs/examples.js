import React from 'react';
import {RadioExamples} from './RadioExamples';
import radioExamplesSrc from '!raw-loader!./RadioExamples.js';

export const examples = [
    {
        title: 'Radio Examples',
        render: RadioExamples,
        source: radioExamplesSrc,
    },
];