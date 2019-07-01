import React from 'react';
import {ChartLegend} from '@cmds/chart-legend';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const ChartLegendExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical" size="large">
            <Spacing type="children" size="large">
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
                <CodeBlock>
{`<ChartLegend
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
/>`}
                </CodeBlock>
                <h3 className="doc-h3">Stacked version</h3>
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
                <CodeBlock>
{`<ChartLegend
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
/>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {ChartLegendExamples};
