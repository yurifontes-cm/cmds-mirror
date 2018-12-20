import React from 'react';
import {BarChart} from '@cmds/bar-chart';
import {CodeBlockExample} from '~components/CodeBlock';
/* eslint-disable max-len */
const BarChartExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<BarChart data={
    [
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
    ]
}></BarChart>`}
            id="barchart-default"
            title="Default"
        >
            <BarChart
                data={[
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
                ]}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<BarChart data={
    [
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
        {
            id: 'e',
            maxValue: 100,
            value: 87,
        },
        {
            id: 'f',
            maxValue: 100,
            value: 44,
        },
    ]
}></BarChart>`}
            id="barchart-five"
            title="5 items"
        >
            <BarChart
                data={[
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
                    {
                        id: 'e',
                        maxValue: 100,
                        value: 87,
                    },
                    {
                        id: 'f',
                        maxValue: 100,
                        value: 44,
                    },
                ]}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<BarChart data={
    [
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
    ]
}></BarChart>`}
            id="barchart-ten"
            title="10 items"
        >
            <BarChart
                data={[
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
                ]}
            />
        </CodeBlockExample>
    </React.Fragment>
);

export {BarChartExamples};
