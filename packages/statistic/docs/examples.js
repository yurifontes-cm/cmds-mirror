import React from 'react';
import {StatisticExamples} from './StatisticExamples';
import StatisticExamplesSrc from '!raw-loader!./StatisticExamples.js';

export const examples = [
    {
        render: StatisticExamples,
        source: StatisticExamplesSrc,
        title: 'Statistic',
    },
];
