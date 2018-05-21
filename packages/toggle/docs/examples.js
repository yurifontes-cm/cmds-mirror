import React from 'react';
import {ToggleExamples} from './ToggleExamples';
import ToggleExamplesSrc from '!raw-loader!./ToggleExamples.js';

export const examples = [
    {
        title: 'Toggle Examples',
        render: ToggleExamples,
        source: ToggleExamplesSrc,
    },
];
