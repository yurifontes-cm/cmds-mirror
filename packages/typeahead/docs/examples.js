import React from 'react';
import {BasicUsage} from './BasicUsage';
import basicUsageSrc from '!raw-loader!./BasicUsage.js';

export const examples = [
    {
        title: 'Basic Usage',
        render: BasicUsage,
        source: basicUsageSrc,
    },
];

export const description = () => <div>Basic Usage</div>;
