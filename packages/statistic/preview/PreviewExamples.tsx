import React, {Component} from 'react';
import classNames from 'classnames';
import {Statistic} from '../src';

import {StatusBadge} from '@cmds/status-badge';
import {Tooltip} from '@cmds/tooltip';
import {staticExamples} from './StaticExamples';


const controls = [
    {
        name: 'Configuration',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Snapshot statistic',
                id: 'snapshot',
            },
            {
                name: 'Engagement statistic',
                id: 'engagement',
            },
        ],
    },
    {
        name: 'Variants',
        id: 'variants',
        viewCategories: ['default'],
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
        viewCategories: ['default'],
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
        viewCategories: ['default'],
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
    {
        name: 'Custom properties',
        id: 'customProps',
        viewCategories: ['default'],
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'custom-default',
            },
            {
                name: 'Custom label',
                id: 'custom-label',
            },
            {
                name: 'Custom value',
                id: 'custom-value',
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

const controlSetup = {
    controls,
    defaultState: {
        viewCategory: 'default',
        connectRight: 'none',
        variants: 'percentage',
        customProps: 'custom-default',
    }
}

const InteractiveExample = ({controlState: exampleState}) => {

    const statisticProps = variantProps[exampleState.variants];

    const getSuppText = {
        'custom-default': '489 emails',
        'custom-label': 'what the hell',
        'custom-value': 'Delivered',
    }

    const showStatisticConfiguration = {
        default:
            <div className={classNames({
                'c-preview': true,
                [`c-preview--${exampleState.customProps}`]: exampleState.customProps,
            })}>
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
                    supplementaryText={
                        exampleState.hasSuppText && getSuppText[exampleState.customProps]
                    }
                />
            </div>,
        snapshot:
            <div className="c-preview c-preview--snapshot-statistic">
                <Statistic
                    id="example-statistic"
                    {...statisticProps}
                    supplementaryText={
                        <div>
                            <div style={{color: '#434d5d', fontSize: '14px'}}>27 emails</div>
                            <div style={{color: '#8e9aad', fontSize: '12px', textTransform: 'none'}}>Delivered</div>
                        </div>
                    }
                    label={undefined}
                    indicatorColor="#ffd06b"
                />
            </div>,
        engagement:
            <div className={classNames({
                'c-preview': true,
                [`c-preview--${exampleState.customProps}`]: exampleState.customProps,
            })}>
                <Statistic
                    id="example-statistic"
                    {...statisticProps}
                    label="fuck yeah"
                    supplementaryText="nah"
                />
            </div>,
    }

    return showStatisticConfiguration[exampleState.viewCategory];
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
