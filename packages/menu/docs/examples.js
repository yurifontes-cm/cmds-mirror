import React from 'react';
import {MenuDisplay} from './MenuDisplay';
import {MenuCode} from '!raw-loader!./MenuCode.js';

export const examples = [
    {
        title: 'Menu',
        render: MenuDisplay,
        source: MenuCode,
    },
];
