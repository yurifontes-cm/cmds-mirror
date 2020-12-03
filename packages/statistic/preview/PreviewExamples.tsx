import React, {Component} from 'react';

import {Statistic} from '../src';

import {StatusBadge} from '@cmds/status-badge';
import {Tooltip} from '@cmds/tooltip';


const numberWithCommas = (num: number) => Number(num).toLocaleString();

const convertToDecimal = (num: number, decCount: number = 0) => {
    return Number(num.toFixed(decCount));
};

const defaultStatistic = () => <Statistic id="type" label="Type of statistic" />;

const emptyState = () => <Statistic id="empty-state" isEmpty={true} label="Emails sent" />;

const wholeNumberEmpty = () => <Statistic id="empty-value" isValuePercentage={false} label="Emails sent" />;

const percentageValue = () => <Statistic id="percentage-value" label="Delivery rate" value={34.312} />;

const wholeNumberValue = () => <Statistic id="whole-number-value" isValuePercentage={false} label="Emails sent" value={354855.9999} />;

const suppLabelEmpty = () => (
    <Statistic id="supp-label-empty-value" isValuePercentage={true} label="Emails sent" supplementaryLabel="emails" />
);

const suppLabel = () => (
    <Statistic
        id="supp-label"
        isValuePercentage={true}
        label="Emails sent"
        supplementaryText={<React.Fragment>{numberWithCommas(convertToDecimal(489))} emails</React.Fragment>}
        value={22}
    />
);

const labelReactNode = () => (
    <div
        style={{
            margin: '15rem'
        }}
    >
        <Statistic
            id="label-desc"
            isValuePercentage={true}
            label={
                <Tooltip
                    id="label-desc"
                    tooltipTriggerSlot="Emails sent"
                    tooltipSlot="ok cool"
                    position="top-center"
                />
            }
            supplementaryText={<React.Fragment>{numberWithCommas(convertToDecimal(489))} emails</React.Fragment>}
            value={22}
        />
    </div>
);

const statusBadgePosReduction = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="pos-reduction"
                data={{value: 8.49, result: 'reduction', status: 'positive'}}
            />
        }
        id="status-badge-positive-reduction"
        isValuePercentage={true}
        label="Emails sent"
        value={13.66}
    />
);

const statusBadgePosGrowth = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="pos-growth"
                data={{value: 2.76, result: 'growth', status: 'positive'}}
            />
        }
        id="status-badge-positive-growth"
        isValuePercentage={true}
        label="Emails sent"
        value={98.567}
    />
);

const statusBadgeNegReduction = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="neg-reduction"
                data={{value: 1, result: 'reduction', status: 'negative'}}
            />
        }
        id="status-badge-negative-reduction"
        isValuePercentage={true}
        label="Emails sent"
        value={67}
    />
);

const statusBadgeNegGrowth = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="neg-growth"
                data={{value: 4, result: 'growth', status: 'negative'}}
            />
        }
        id="status-badge-negative-growth"
        isValuePercentage={true}
        label="Emails sent"
        value={21}
    />
);

const statusBadgeNeutral = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="neutral"
                data={{value: 0, status: 'neutral'}}
            />
        }
        id="status-badge-neutral"
        isValuePercentage={true}
        label="Emails sent"
        value={89.23}
    />
);

const statusBadgeEmpty = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="empty"
                data={{status: 'neutral'}}
            />
        }
        id="status-badge-empty-value"
        isValuePercentage={true}
        label="Emails sent"
    />
);

const statusBadgeZero = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="neutral"
                data={{value: 0, status: 'neutral'}}
            />
        }
        id="status-badge-neutral"
        isValuePercentage={true}
        label="Emails sent"
        value={0}
    />
);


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
    {
        name: 'Default',
        component: defaultStatistic
    },
    {
        name: 'Zero',
        component: statusBadgeZero,
    },
    {
        name: 'Empty state',
        component: emptyState
    },
    {
        name: 'Whole number empty value',
        component: wholeNumberEmpty
    },
    {
        name: 'Percentage value',
        component: percentageValue
    },
    {
        name: 'Whole number value',
        component: wholeNumberValue
    },
    {
        name: 'Supplementary label empty value',
        component: suppLabelEmpty
    },
    {
        name: 'Supplementary label',
        component: suppLabel
    },
    {
        name: 'Label as Tooltip',
        component: labelReactNode
    },
    {
        name: 'With Status badge positive reduction',
        component: statusBadgePosReduction
    },
    {
        name: 'With Status badge positive growth',
        component: statusBadgePosGrowth
    },
    {
        name: 'With Status badge negative reduction',
        component: statusBadgeNegReduction
    },
    {
        name: 'With Status badge negative growth',
        component: statusBadgeNegGrowth
    },
    {
        name: 'With Status badge neutral',
        component: statusBadgeNeutral
    },
    {
        name: 'With Status empty',
        component: statusBadgeEmpty
    }
];

export {examples};
