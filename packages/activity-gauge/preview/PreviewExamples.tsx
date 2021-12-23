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
            {
                name: 'No data available',
                id: 'no-data',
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
            status: 'positive',
        },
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
            status: 'positive',
        },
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
            status: 'negative',
        },
    },
    'no-data': {
        heading: 'New subscribers',
        id: 'new-subscribers',
        comparisonDataA: {value: 0, percentage: 0},
        comparisonDataB: {value: 0, percentage: 0},
    }
}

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
            },
        },
        codeSample: ({controlState}) => {

            const variant = controlState.variants;

            const activityGaugeData = variants[variant];

            return `<ActivityGauge
    heading="${activityGaugeData.heading}" 
    id="${activityGaugeData.id}" ${activityGaugeData.periodOfTime ? `
    periodOfTime="${activityGaugeData.periodOfTime}"` : ''}
    comparisonDataA={${JSON.stringify(activityGaugeData.comparisonDataA)}} 
    comparisonDataB={${JSON.stringify(activityGaugeData.comparisonDataB)}} ${controlState.variants !== 'no-data' ? `
    statusBadgeSlot={
        <StatusBadge
            id="activity-gauge-example"
            data={${JSON.stringify(activityGaugeData.statusBadgeData)}}
        />
    }` : ''}
/>`
            },
        component: interactiveActivityGauge,
    },
];
