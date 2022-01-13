import React from 'react';
import {ChartLegend} from '../src';
import {staticExamples} from './StaticExamples';

const controls = [
    {
        name: 'Variants',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Stacked',
                id: 'stacked',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'default',
    },
}

const chartData = [
        {
            displayValue: 'Item 1',
            id: 'a',
            shade: '100',
        },
        {
            displayValue: 'Item 2',
            id: 'b',
            shade: '300',
        },
        {
            displayValue: 'Item 3',
            id: 'c',
            shade: '500',
        },
        {
            displayValue: 'Item 4',
            id: 'd',
            shade: '700',
        },
        {
            displayValue: 'Item 5',
            id: 'e',
            shade: '900',
        },
    ];

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div>
            <ChartLegend isStacked={exampleState.appearance === 'stacked'} data={chartData as any} />
        </div>
    )
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        controlSetup,
        component: InteractiveExample,
    },
];

export {examples};
