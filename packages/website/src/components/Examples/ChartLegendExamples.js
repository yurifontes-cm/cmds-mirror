import React from 'react';
import {ChartLegend} from '@cmds/chart-legend';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const ChartLegendExamples = () => (
    <React.Fragment>
        <Spacing insideVerticalSize="large">
            <Spacing childrenSize="large">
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
                <Codeblock>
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
                </Codeblock>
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
                <Codeblock>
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
                </Codeblock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {ChartLegendExamples};
