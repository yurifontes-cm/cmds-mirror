import React, {Component} from 'react';
import classNames from 'classnames';
import {Statistic} from '../src';
import {InfoIcon} from '@cmds/icon';
import {StatusBadge} from '@cmds/status-badge';
import {Tooltip} from '@cmds/tooltip';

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
                name: 'Status badge positive reduction',
                id: 'status-badge-positive-reduction',
            },
            {
                name: 'Status badge positive growth',
                id: 'status-badge-positive-growth',
            },
            {
                name: 'Status badge negative reduction',
                id: 'status-badge-negative-reduction',
            },
            {
                name: 'Status badge negative growth',
                id: 'status-badge-negative-growth',
            },
            {
                name: 'Status badge neutral',
                id: 'status-badge-neutral',
            },
            {
                name: 'Status badge empty',
                id: 'status-badge-empty',
            },
            {
                name: 'Status badge zero',
                id: 'status-badge-zero',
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
                name: 'Description',
                id: 'hasDescription',
            },
            {
                name: 'Title with tooltip',
                id: 'hasTooltip',
            },
            {
                name: 'Indicator',
                id: 'hasIndicator',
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
                name: 'Custom title',
                id: 'custom-title',
            },
            {
                name: 'Custom value',
                id: 'custom-value',
            },
            {
                name: 'Custom description',
                id: 'custom-description',
            },
        ],
    },
];


const variantProps: {[key: string]: any} = {
        percentage: {
            id: 'percentage-value',
            title: 'Delivery rate',
            value: '34.3%',
        },
        zero: {
            title: 'Subscriber rate',
            id: 'zero-value',
            value: '0%',
        },
        empty: {
            title: 'Delivery rate',
            id: 'empty-value',
            value: undefined,
            isEmpty: true,
        },
        'whole-number': {
            id: 'whole-number-value',
            title: 'Emails sent',
            value: '354,855',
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

    const getStatusBadge = {
        'status-badge-positive-reduction':
            <StatusBadge
                id="pos-reduction"
                data={{value: 8.49, result: 'reduction', status: 'positive'}}
            />,
        'status-badge-positive-growth':
            <StatusBadge
                id="pos-growth"
                data={{value: 2.76, result: 'growth', status: 'positive'}}
            />,
        'status-badge-negative-reduction':
            <StatusBadge
                id="neg-reduction"
                data={{value: 1, result: 'reduction', status: 'negative'}}
            />,
        'status-badge-negative-growth':
            <StatusBadge
                id="neg-growth"
                data={{value: 4, result: 'growth', status: 'negative'}}
            />,
        'status-badge-neutral':
            <StatusBadge
                id="neutral"
                data={{value: 0, status: 'neutral'}}
            />,
        'status-badge-empty':
            <StatusBadge
                id="empty"
                data={{status: 'neutral'}}
            />,
        'status-badge-zero':
            <StatusBadge
                id="neutral"
                data={{value: 0, status: 'neutral'}}
            />,
    }

    const getDescription = {
        'custom-default': '489 emails',
        'custom-title': 'Sent emails',
        'custom-value': 'Delivered',
        'custom-description': 'Great emails sent',
    }

    const showStatisticConfiguration = {
        default:
            <div className={classNames({
                'c-preview': true,
                [`c-preview--${exampleState.customProps}`]: exampleState.customProps,
            })}
            style={{marginTop: '10rem', marginLeft: '10rem'}}>
                <Statistic
                    id="example-statistic"
                    indicatorColor={exampleState.hasIndicator && 'peachpuff'}
                    {...statisticProps}
                    connectRight={exampleState.connectRight !== 'none' && getStatusBadge[exampleState.connectRight]}
                    title={exampleState.hasTooltip === true ?
                        <Tooltip
                            id="example-statistic-tip"
                            tooltipTriggerSlot={
                                <span style={{borderBottom: '1px dashed'}}>{`${variantProps[exampleState.variants].title}`}</span>
                            }
                            tooltipSlot="Description for title"
                            position="top-center"
                        /> : `${variantProps[exampleState.variants].title}`
                    }
                    description={
                        exampleState.hasDescription && getDescription[exampleState.customProps]
                    }
                />
            </div>,
        snapshot:
            <div className="c-preview c-preview--snapshot-statistic">
                <Statistic
                    id="example-statistic"
                    {...statisticProps}
                    description={
                        <div>
                            <div style={{color: '#434d5d', fontSize: '14px'}}>27 emails</div>
                            <div style={{color: '#8e9aad', fontSize: '12px', textTransform: 'none'}}>Delivered</div>
                        </div>
                    }
                    title={undefined}
                    indicatorColor="#ffd06b"
                />
            </div>,
        engagement:
            <div className="c-preview c-preview--snapshot-engagement">
                <Statistic
                    id="example-statistic"
                    {...statisticProps}
                    title={
                        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                            <div>
                                <a href="#">
                                    Active
                                </a>
                            </div>
                            <Tooltip
                                id="example-statistic"
                                tooltipTriggerSlot={<InfoIcon size="small" />}
                                tooltipSlot="Last opened or clicked in past 30 days"
                                position="top-center"
                                width="auto"
                            />
                        </div>
                    }
                    description="0 subscribers"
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
];

export {examples};
