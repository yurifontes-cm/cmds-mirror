import React from 'react';
import {TableStyles} from './TableStyles';
import tableStylesSrc from '!raw-loader!./TableStyles.js';

export const examples = [
    {
        title: 'Table Styles',
        render: TableStyles,
        source: tableStylesSrc,
    },
];

export const description = () => <div>Table Styles</div>;
