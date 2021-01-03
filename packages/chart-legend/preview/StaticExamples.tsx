import React, {Component} from 'react';
import {ChartLegend} from '../src';

export const staticExamples = [
    {
        name: 'Default',
        component: () => (
            <ChartLegend
                data={[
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
                ]}
            />
        ),
    },
    {
        name: 'Stacked',
        component: () => (
            <ChartLegend
                data={[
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
                ]}
                isStacked={true}
            />
        ),
    },
];
