import React, {Component} from 'react';

import {Statistic} from '../src';

import {StatusBadge} from '@cmds/status-badge';
import {Tooltip} from '@cmds/tooltip';
import {staticExamples} from './StaticExamples';


const controls = [
    {
        name: 'Variants',
        id: 'variants',
        type: 'union',
        values: [
            {
                name: 'Zero percent',
                id: 'zero',
            },
            {
                name: 'Empty',
                id: 'empty',
            },
            {
                name: 'Percentage value',
                id: 'percentage',
            },
            {
                name: 'Whole number',
                id: 'whole-number',
                disableRule: (exampleState: any) => {
                    return exampleState.hasSuppText === true;
                },
            },
        ],
    },
    {
        name: 'Connect right',
        id: 'connectRight',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Status badge',
                id: 'status-badge',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Supplementary text',
                id: 'hasSuppText',
                disableRule: (exampleState: any) => {
                    return exampleState.variants === 'whole-number';
                },
            },
            {
                name: 'Label with tooltip',
                id: 'hasTooltip',
            },
        ],
    },
];


const variantProps: {[key: string]: any} = {
        percentage: {
            id: 'percentage-value',
            label: 'Delivery rate',
            value: 34.312,
        },
        zero: {
            label: 'Subscriber rate',
            id: 'zero-value',
            value: 0,
        },
        empty: {
            label: 'Delivery rate',
            id: 'empty-value',
            value: undefined,
            isEmpty: true,
        },
        'whole-number': {
            id: 'whole-number-value',
            label: 'Emails sent',
            isValuePercentage: false,
            value: 354855.9999,
        },
    };

    // const statisticProps = variantProps[exampleState.variants];

const controlSetup = {
    controls,
    defaultState: {
        connectRight: 'none',
        variants: 'percentage',
    }
}

const InteractiveExample = ({controlState: exampleState}) => {

    const statisticProps = variantProps[exampleState.variants];

    return (
        <div className="cmds-g-layout-grouping">
            <Statistic
                id="example-statistic"
                {...statisticProps}
                connectRight={exampleState.connectRight === 'status-badge' &&
                    <StatusBadge
                        id="example-statistic-status-badge"
                        data={{value: 12, status: 'positive', result: 'growth'}}
                    />
                }
                label={exampleState.hasTooltip === true ?
                    <Tooltip
                        id="example-statistic-tip"
                        tooltipTriggerSlot={
                            <span style={{borderBottom: '1px dashed'}}>{`${variantProps[exampleState.variants].label}`}</span>
                        }
                        tooltipSlot="Description for label"
                        position="top-center"
                    /> : `${variantProps[exampleState.variants].label}`
                }
                supplementaryText={exampleState.hasSuppText === true && "489 emails"}
            />
        </div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    ...staticExamples,
];

export {examples};
