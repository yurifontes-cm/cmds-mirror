import React from 'react';
import {ChartLegend} from '@cmds/chart-legend';
import {CodeBlock} from '~components/CodeBlock';

const ChartLegendExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="chart-legend-default"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="chart-legend-default"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<ChartLegend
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
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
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
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="chart-legend-stacked"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Stacked version</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="chart-legend-stacked"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<ChartLegend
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
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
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
            </div>
        </div>
    </React.Fragment>
);

export {ChartLegendExamples};
