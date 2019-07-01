import React from 'react';
import {BarChart} from '@cmds/bar-chart';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';
/* eslint-disable max-len */
const BarChartExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical" size="small">
            <Spacing type="children" size="small">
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
                <p className="doc-small-text" style={{textAlign: 'center'}}>Default</p>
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
                <p className="doc-small-text" style={{textAlign: 'center'}}>Example with more data</p>
                <CodeBlock>
{`<BarChart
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
/>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {BarChartExamples};
