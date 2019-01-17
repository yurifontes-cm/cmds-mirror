import React, {Component} from 'react';
import {BarChart} from '../src/index';

const defaultBarChart = () => (
    <BarChart
        data={[
            {
                id: 'a',
                maxValue: 100,
                value: 90
            },
            {
                id: 'b',
                maxValue: 1000,
                value: 800
            },
            {
                id: 'c',
                maxValue: 100,
                value: 5
            },
            {
                id: 'd',
                maxValue: 100,
                value: 23
            }
        ]}
    />
);

const fiveItems = () => (
    <BarChart
        data={[
            {
                id: 'a',
                maxValue: 100,
                value: 90
            },
            {
                id: 'b',
                maxValue: 1000,
                value: 800
            },
            {
                id: 'c',
                maxValue: 100,
                value: 5
            },
            {
                id: 'd',
                maxValue: 100,
                value: 23
            },
            {
                id: 'e',
                maxValue: 100,
                value: 87
            },
            {
                id: 'f',
                maxValue: 100,
                value: 44
            }
        ]}
    />
);

const sixItems = () => (
    <BarChart
        data={[
            {
                id: 'a',
                maxValue: 1000,
                value: 960
            },
            {
                id: 'b',
                maxValue: 1000,
                value: 800
            },
            {
                id: 'c',
                maxValue: 100,
                value: 50
            },
            {
                id: 'd',
                maxValue: 100,
                value: 63
            },
            {
                id: 'e',
                maxValue: 100,
                value: 87
            },
            {
                id: 'f',
                maxValue: 100,
                value: 24
            },
            {
                id: 'g',
                maxValue: 1000,
                value: 700
            }
        ]}
    />
);

const tenItems = () => (
    <BarChart
        data={[
            {
                id: 'a',
                maxValue: 1000,
                value: 960
            },
            {
                id: 'b',
                maxValue: 1000,
                value: 800
            },
            {
                id: 'c',
                maxValue: 100,
                value: 50
            },
            {
                id: 'd',
                maxValue: 100,
                value: 63
            },
            {
                id: 'e',
                maxValue: 100,
                value: 87
            },
            {
                id: 'f',
                maxValue: 100,
                value: 24
            },
            {
                id: 'g',
                maxValue: 1000,
                value: 550
            },
            {
                id: 'h',
                maxValue: 100,
                value: 78
            },
            {
                id: 'i',
                maxValue: 1000,
                value: 887
            },
            {
                id: 'j',
                maxValue: 100,
                value: 78
            },
            {
                id: 'k',
                maxValue: 100,
                value: 14
            }
        ]}
    />
);

export const examples = [
    {
        name: 'Default',
        component: defaultBarChart
    },
    {
        name: '5 Items',
        component: fiveItems
    },
    {
        name: '6 Items',
        component: sixItems
    },
    {
        name: '10 Items',
        component: tenItems
    }
];
