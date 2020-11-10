import React from 'react';
import {ActivityGauge} from '../src';
import {StatusBadge} from '@cmds/status-badge';


/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Variants',
        id: 'variants',
        type: 'union',
        values: [
            {
                name: 'Minimal data',
                id: 'minimal',
            },
            {
                name: 'Partially full gauge',
                id: 'half',
            },
            {
                name: 'Almost full gauge',
                id: 'full',
            },
        ],
    },
];

const variants = {
    minimal: {
        heading: 'New subscribers',
        id: 'new-subscribers',
        periodOfTime: '30 days',
        comparisonDataA: {value: 140086, percentage: 0.17700655912117125},
        comparisonDataB: {value: 0, percentage: 0},
        statusBadgeData: {
            value: 4.99,
            result: 'reduction',
            status: 'positive'
        }
    },
    half: {
        heading: 'New subscribers',
        id: 'new-subscribers',
        periodOfTime: '30 days',
        comparisonDataA: {value: 156608, percentage: 50},
        comparisonDataB: {value: 160009, percentage: 40},
        statusBadgeData: {
            value: 4.99,
            result: 'reduction',
            status: 'positive'
        }
    },
    full: {
        heading: 'Emails opened',
        id: 'emails-opened',
        periodOfTime: '120 days',
        comparisonDataA: {value: 34567890, percentage: 99},
        comparisonDataB: {value: 467, percentage: 95},
        statusBadgeData: {
            value: 39,
            result: 'growth',
            status: 'negative'
        }
    },
}

// const activityGaugeData = variants[exampleState.variants];

const defaultComponent = () => (
    <ActivityGauge
        id="default"
        comparisonDataA={{value: 1, percentage: 5}}
        comparisonDataB={{value: 160009, percentage: 40}}
        heading="Heading text"
    />)
;

const positiveReduction = () => (
    <ActivityGauge
        comparisonDataA={{value: 156608, percentage: 50}}
        comparisonDataB={{value: 160009, percentage: 40}}
        periodOfTime="30 days"
        heading="New subscribers"
        id="positive-reduction"
        statusBadgeSlot={
            <StatusBadge
                data={{
                    value: 4.99,
                    result: 'reduction',
                    status: 'positive'
                }}
            />
        }
    />
);

const negativeGrowth = () => (
    <ActivityGauge
        comparisonDataA={{value: 34567890, percentage: 99}}
        comparisonDataB={{value: 467, percentage: 95}}
        periodOfTime="120 days"
        heading="Emails opened"
        id="negative-growth"
        statusBadgeSlot={
            <StatusBadge
                data={{
                    value: 39,
                    result: 'growth',
                    status: 'negative'
                }}
            />
        }
    />
);

const smallNumber = () => (
    <ActivityGauge
        comparisonDataA={{value: 140086, percentage: 0.17700655912117125}}
        comparisonDataB={{value: 0, percentage: 0}}
        periodOfTime="30 days"
        heading="New subscribers"
        id="small-number"
        statusBadgeSlot={
            <StatusBadge
                data={{
                    value: 0,
                    result: 'reduction',
                    status: 'positive'
                }}
            />
        }
    />
);

const noData = () => (
    <ActivityGauge
        comparisonDataA={{value: 0, percentage: 0}}
        comparisonDataB={{value: 0, percentage: 0}}
        heading="New subscribers"
    />
);

const multipleGauges = () => (
    <div className="cmds-grid">
        <div className="cmds-grid-4">
            <ActivityGauge
                heading="Heading text"
                id="unique-id"
                comparisonDataA={{value: 0, percentage: 0}}
                comparisonDataB={{value: 0, percentage: 0}}
            />
        </div>
        <div className="cmds-grid-4">
            <ActivityGauge
                comparisonDataA={{value: 156608, percentage: 50}}
                comparisonDataB={{value: 160009, percentage: 40}}
                heading="New subscribers"
                id="new-subscribers"
                periodOfTime="30 days"
                statusBadgeSlot={
                    <StatusBadge
                        data={{
                            value: 4.99,
                            result: 'reduction',
                            status: 'positive'
                        }}
                    />
                }
            />
        </div>
        <div className="cmds-grid-4">
        <ActivityGauge
            comparisonDataA={{value: 34567890, percentage: 99}}
            comparisonDataB={{value: 467, percentage: 95}}
            heading="Emails opened"
            id="emails-opened"
            periodOfTime="120 days"
            statusBadgeSlot={
                <StatusBadge
                    data={{
                        value: 39,
                        result: 'growth',
                        status: 'negative'
                    }}
                />
            }
        />
        </div>
    </div>
);

const interactiveActivityGauge = ({controlState}) => {


    const activityGaugeData = variants[controlState.variants];

    return (
        <ActivityGauge
                heading={activityGaugeData.heading}
                id={activityGaugeData.id}
                periodOfTime={activityGaugeData.periodOfTime}
                comparisonDataA={activityGaugeData.comparisonDataA}
                comparisonDataB={activityGaugeData.comparisonDataB}
                statusBadgeSlot={
                    <StatusBadge
                        id="activity-gauge-example"
                        data={activityGaugeData.statusBadgeData}
                    />
                }
            />
    )
}

export const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        controlSetup: {
            controls,
            defaultState: {
                 variants: 'full',
            }
        },
        codeSample: (controlState) => { 

            
            const activityGaugeData = variants[controlState.variants];
            return `<ActivityGauge
    heading="${activityGaugeData.heading}" 
    id="${activityGaugeData.id}" 
    periodOfTime="${activityGaugeData.periodOfTime}" 
    comparisonDataA={${JSON.stringify(activityGaugeData.comparisonDataA)}} 
    comparisonDataB={${JSON.stringify(activityGaugeData.comparisonDataB)}}  
    statusBadgeSlot={
        <StatusBadge
            id="activity-gauge-example"
            data={${JSON.stringify(activityGaugeData.statusBadgeData)}}
        />} 
/>`},
        component: interactiveActivityGauge,
    },
    {
        name: 'Default',
        component: defaultComponent
    },
    {
        name: 'Positive reduction',
        component: positiveReduction
    },
    {
        name: 'Negative growth',
        component: negativeGrowth
    },
    {
        name: 'Small number',
        component: smallNumber
    },
    {
        name: 'No data available',
        component: noData
    },
    {
        name: 'Multiple gauges',
        component: multipleGauges
    }
];
