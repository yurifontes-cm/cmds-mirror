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
                enableRule: (event: any, exampleState: any) => {
                    return {status: 'empty'};
                },
            },
            {
                name: 'Growth',
                id: 'growth',
                disableRule: (exampleState: any) => {
                    return exampleState.status === 'empty';
                },
            },
            {
                name: 'Reduction',
                id: 'reduction',
                disableRule: (exampleState: any) => {
                    return exampleState.status === 'empty';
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
                enableRule: (event: any, exampleState: any) => {
                    return {result: 'neutral'};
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
        values: [
            {
                name: 'Zero',
                id: 'zero',
                disableRule: (exampleState: any) => {
                    return exampleState.status === 'empty';
                },
            },
            {
                name: 'Fifty',
                id: 'fifty',
                disableRule: (exampleState: any) => {
                    return exampleState.status === 'empty';
                },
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
    ...staticExamples,
];

export {examples};
