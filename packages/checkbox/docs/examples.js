import React from 'react';
import {CheckboxExamples} from './CheckboxExamples';
import checkboxExamplesSrc from '!raw-loader!./CheckboxExamples.js';

export const examples = [
    {
        title: 'Checkbox Examples',
        render: CheckboxExamples,
        source: checkboxExamplesSrc,
    },
];

export const description = () => <div>Checkbox Examples</div>;
