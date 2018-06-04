import React from 'react';
import {ChartLegend} from '../../chart-legend/src';
import {CodeBlock} from '../../website/src/components/CodeBlock';

const ChartLegendExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="chart-legend-default" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="chart-legend-default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<ChartLegend data={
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
}></ChartLegend>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <ChartLegend data={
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
                }></ChartLegend>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="chart-legend-stacked" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Stacked version</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="chart-legend-stacked">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<ChartLegend data={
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
}></ChartLegend>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <ChartLegend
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
                ></ChartLegend>
            </div>
        </div>
    </React.Fragment>
);

export {ChartLegendExamples};