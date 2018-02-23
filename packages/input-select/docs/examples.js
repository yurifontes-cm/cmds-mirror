import React from 'react';
import {InputSelectDisplay} from './InputSelectDisplay';
import InputSelectSrc from '!raw-loader!./InputSelectDisplay.js';
import {InputSelectError} from './InputSelectError';
import inputSelectErrorSrc from '!raw-loader!./inputSelectError';

export const examples = [
    {
        render: InputSelectDisplay,
        source: InputSelectSrc,
        title: 'Input with Select',
    },
    {
        render: InputSelectError,
        source: inputSelectErrorSrc,
        title: 'Input with Select: error',
    },
];
