import React, {Component} from 'react';
import {BarChart} from '../src/index';

const controls = [
    {
        name: 'Variants',
        id: 'variants',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'More data',
                id: 'more',
            },
        ],
    },
];


const defaultData = [
    {
        id: 'a',
        maxValue: 100,
        value: 90,
    },
    {
        id: 'b',
        maxValue: 1000,
        value: 800,
    },
    {
        id: 'c',
        maxValue: 100,
        value: 5,
    },
    {
        id: 'd',
        maxValue: 100,
        value: 23,
    },
];

const moreData = [
    {
        id: 'a',
        maxValue: 1000,
        value: 960,
    },
    {
        id: 'b',
        maxValue: 1000,
        value: 800,
    },
    {
        id: 'c',
        maxValue: 100,
        value: 50,
    },
    {
        id: 'd',
        maxValue: 100,
        value: 63,
    },
    {
        id: 'e',
        maxValue: 100,
        value: 87,
    },
    {
        id: 'f',
        maxValue: 100,
        value: 24,
    },
    {
        id: 'g',
        maxValue: 1000,
        value: 550,
    },
    {
        id: 'h',
        maxValue: 100,
        value: 78,
    },
    {
        id: 'i',
        maxValue: 1000,
        value: 887,
    },
    {
        id: 'j',
        maxValue: 100,
        value: 78,
    },
    {
        id: 'k',
        maxValue: 100,
        value: 14,
    },
];

const controlSetup = {
    controls,
    defaultState: {
        variants: 'default',
    },
}

const InteractiveExample = ({controlState: exampleState}) => {

    const gaugeExampleRender: {[key: string]: any} = {
        default: <BarChart data={defaultData} />,
        more: <BarChart data={moreData} />,
    };

    return (
        <div style={{width: '100%'}}>{gaugeExampleRender[exampleState.variants]}</div>
    )
}

export const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup
    },
];
