import React from 'react';
import {ChartLegend} from '@cmds/chart-legend';
import {CodeBlockExample} from '~components/CodeBlock';

const ChartLegendExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<ChartLegend
    data={
        [
            {
                displayValue: 'Item 1',
                id: 'a',
                shade: '100'
            },
            {
                displayValue: 'Item 2',
                id: 'b',
                shade: '300'
            },
            {
                displayValue: 'Item 3',
                id: 'c',
                shade: '500'
            },
            {
                displayValue: 'Item 4',
                id: 'd',
                shade: '700'
            },
            {
                displayValue: 'Item 5',
                id: 'e',
                shade: '900'
            }
        ]
    }
/>`}
            id="chartlegend-default"
            title="Default"
        >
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
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<ChartLegend
    data={
        [
            {
                displayValue: 'Item 1',
                id: 'a',
                shade: '100'
            },
            {
                displayValue: 'Item 2',
                id: 'b',
                shade: '300'
            },
            {
                displayValue: 'Item 3',
                id: 'c',
                shade: '500'
            },
            {
                displayValue: 'Item 4',
                id: 'd',
                shade: '700'
            },
            {
                displayValue: 'Item 5',
                id: 'e',
                shade: '900'
            }
        ]
    }
    isStacked={true}
/>`}
            id="chartlegend-stacked"
            title="Stacked"
        >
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
        </CodeBlockExample>
    </React.Fragment>
);

export {ChartLegendExamples};
