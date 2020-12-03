import React, {Component} from 'react';
import {StatusBadge} from '../src';



const BadgeWrapper = ({children}) => <div style={{height: '24px', lineHeight: '1'}}>{children}</div>;

const defaultEmpty = () => (
    <div
        style={{
            margin: '5rem'
        }}
    >
        <BadgeWrapper>
            <StatusBadge id="default" />
        </BadgeWrapper>
    </div>
);

const neutral = () => (
    <BadgeWrapper>
        <StatusBadge id="neutral-value" data={{value: 0}} />
    </BadgeWrapper>
);

const posGrowth = () => (
    <BadgeWrapper>
        <StatusBadge id="positive-growth" data={{result: 'growth', status: 'positive'}} />
    </BadgeWrapper>
);

const posReduction = () => (
    <BadgeWrapper>
        <StatusBadge id="positive-reduction" result="reduction" status="positive" />
        <StatusBadge id="positive-reduction" data={{result: 'reduction', status: 'positive'}} />
    </BadgeWrapper>
);

const posGrowthValue = () => (
    <BadgeWrapper>
        <StatusBadge id="positive-growth-value" data={{value: 3.999, result: 'growth', status: 'positive'}} />
    </BadgeWrapper>
);

const posReductionValue = () => (
    <BadgeWrapper>
        <StatusBadge id="positive-growth-value" data={{value: 3.5, result: 'reduction', status: 'positive'}} />
    </BadgeWrapper>
);

const negGrowth = () => (
    <BadgeWrapper>
        <StatusBadge id="positive-growth-value" data={{result: 'growth', status: 'negative'}} />
    </BadgeWrapper>
);

const negReduction = () => (
    <BadgeWrapper>
        <StatusBadge id="positive-growth-value" data={{result: 'reduction', status: 'negative'}} />
    </BadgeWrapper>
);

const negGrowthValue = () => (
    <BadgeWrapper>
        <StatusBadge id="positive-growth-value" data={{value: 50.3, result: 'growth', status: 'negative'}} />
    </BadgeWrapper>
);

const negReductionValue = () => (
    <BadgeWrapper>
        <StatusBadge id="positive-growth-value" data={{value: 50.3, result: 'reduction', status: 'negative'}} />
    </BadgeWrapper>
);

const tooltipPos = () => (
    <div
        style={{
            margin: '5rem'
        }}
    >
        <BadgeWrapper>
            <StatusBadge id="tooltip-position" tooltipPosition="top-center" />
        </BadgeWrapper>
    </div>
);

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div className="cmds-g-layout-grouping">
            <StatusBadge 
                id="yep"
                data={{
                    value: exampleState.status === 'empty' ? undefined : badgeValueProps[exampleState.badgeValue],
                    status: exampleState.status === 'neutral-value' ? 'neutral' : exampleState.status,
                    result: exampleState.result
                }}
            />
        </div>
    )
}


const controls = [
    {
        name: 'Result',
        id: 'result',
        type: 'union',
        values: [
            {
                name: 'Neutral',
                id: 'neutral',
                enableRule: (event: any, exampleState: any) => {
                    return {status: 'empty'};
                },
            },
            {
                name: 'Growth',
                id: 'growth',
                disableRule: (exampleState: any) => {
                    return exampleState.status === 'empty';
                },
            },
            {
                name: 'Reduction',
                id: 'reduction',
                disableRule: (exampleState: any) => {
                    return exampleState.status === 'empty';
                },
            },
        ],
    },
    {
        name: 'Status',
        id: 'status',
        type: 'union',
        values: [
            {
                name: 'Empty',
                id: 'empty',
                enableRule: (event: any, exampleState: any) => {
                    return {result: 'neutral'};
                },
            },
            {
                name: 'Neutral',
                id: 'neutral-value',
            },
            {
                name: 'Positive',
                id: 'positive',
            },
            {
                name: 'Negative',
                id: 'negative',
            },
        ],
    },
    {
        name: 'Badge value',
        id: 'badgeValue',
        type: 'union',
        values: [
            {
                name: 'Zero',
                id: 'zero',
                disableRule: (exampleState: any) => {
                    return exampleState.status === 'empty';
                },
            },
            {
                name: 'Fifty',
                id: 'fifty',
                disableRule: (exampleState: any) => {
                    return exampleState.status === 'empty';
                },
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        status: 'positive',
        result: 'growth',
        badgeValue: 'fifty',
    }
}

const badgeValueProps: {[key: string]: number} = {
        zero: 0.0,
        fifty: 50,
    };

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'Default',
        component: defaultEmpty
    },
    {
        name: 'Neutral',
        component: neutral
    },
    {
        name: 'Positive with growth',
        component: posGrowth
    },
    {
        name: 'Positive with reduction',
        component: posReduction
    },
    {
        name: 'Positive with growth value',
        component: posGrowthValue
    },
    {
        name: 'Positive with reduction value',
        component: posReductionValue
    },
    {
        name: 'Negative with growth',
        component: negGrowth
    },
    {
        name: 'Negative with reduction',
        component: negReduction
    },
    {
        name: 'Negative with growth value',
        component: negGrowthValue
    },
    {
        name: 'Negative with reduction value',
        component: negReductionValue
    },
    {
        name: 'Change tooltip position – when there is no value',
        component: tooltipPos
    }
];

export {examples};
