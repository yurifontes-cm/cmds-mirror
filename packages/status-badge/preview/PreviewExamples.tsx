import React, {Component} from 'react';
import {StatusBadge} from '../src';
import {staticExamples} from './StaticExamples';

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div className="cmds-g-layout-grouping">
            <StatusBadge 
                id="yep"
                data={{
                    value: exampleState.status === 'empty' ? undefined : badgeValueProps[exampleState.badgeValue],
                    status: exampleState.status === 'neutral-value' ? 'neutral' : exampleState.status,
                    result: exampleState.result
                }}
                tooltipPosition={exampleState.tooltipPosition}
            />
        </div>
    )
}


const controls = [
    {
        name: 'Result',
        id: 'result',
        type: 'union',
        values: [
            {
                name: 'Neutral',
                id: 'neutral',
            },
            {
                name: 'Growth',
                id: 'growth',
                enableRule: (event: any, exampleState: any) => {
                    if (exampleState.status === 'empty') {
                        return {status: 'neutral-value'};
                    }
                },
            },
            {
                name: 'Reduction',
                id: 'reduction',
                enableRule: (event: any, exampleState: any) => {
                    if (exampleState.status === 'empty') {
                        return {status: 'neutral-value'};
                    }
                },
            },
        ],
    },
    {
        name: 'Status',
        id: 'status',
        type: 'union',
        values: [
            {
                name: 'Empty',
                id: 'empty',
                hideOption: (exampleState: any) => {
                    return exampleState.result !== 'neutral';
                },
            },
            {
                name: 'Neutral',
                id: 'neutral-value',
            },
            {
                name: 'Positive',
                id: 'positive',
            },
            {
                name: 'Negative',
                id: 'negative',
            },
        ],
    },
    {
        name: 'Badge value',
        id: 'badgeValue',
        type: 'union',
        viewCategories: ['result', 'status'],
        viewSubCategories: ['neutral-value', 'positive', 'negative'],
        values: [
            {
                name: 'Zero',
                id: 'zero',
            },
            {
                name: 'Fifty',
                id: 'fifty',
            },
        ],
    },
    {
        name: 'Tooltip position',
        viewSubCategories: ['empty'],
        id: 'tooltipPosition',
        type: 'union',
        values: [
            {
                name: 'Bottom center',
                id: 'bottom-center',
            },
            {
                name: 'Bottom left',
                id: 'bottom-left',
            },
            {
                name: 'Bottom right',
                id: 'bottom-right',
            },
            {
                name: 'Left middle',
                id: 'left-middle',
            },
            {
                name: 'Right middle (default)',
                id: 'right-middle',
            },
            {
                name: 'Top center',
                id: 'top-center',
            },
            {
                name: 'Top right',
                id: 'top-right',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        status: 'positive',
        result: 'growth',
        badgeValue: 'fifty',
        tooltipPosition: 'right-middle',
    }
}

const badgeValueProps: {[key: string]: number} = {
        zero: 0.0,
        fifty: 50,
    };

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
];

export {examples};
