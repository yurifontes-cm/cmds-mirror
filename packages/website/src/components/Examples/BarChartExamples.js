import React from 'react';
import {BarChart} from '@cmds/bar-chart';
import {CodeBlock} from '~components/CodeBlock';
/* eslint-disable max-len */
const BarChartExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="bar-chart-default"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="bar-chart-default"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<BarChart data={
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
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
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
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="bar-chart-five-items"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">5 items</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="bar-chart-five-items"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<BarChart data={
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
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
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
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="bar-chart-ten-items"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">10 items</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="bar-chart-ten-items"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<BarChart data={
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
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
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
            </div>
        </div>
    </React.Fragment>
);

export {BarChartExamples};
