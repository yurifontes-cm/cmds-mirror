import React from 'react';
import {BarChartExamples} from './BarChartExamples';
import BarChartExamplesSrc from '!raw-loader!./BarChartExamples.js';

export const examples = [
    {
        render: BarChartExamples,
        source: BarChartExamplesSrc,
        title: 'Bar Chart',
    },
];
