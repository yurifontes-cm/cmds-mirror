import React, {Component, useState, useEffect} from 'react';
import {ActivityGauge} from '@cmds/activity-gauge';
import {Button} from '@cmds/button';
import {StatusBadge} from '@cmds/status-badge';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Activity gauge data',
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
    {
        name: 'Composition',
        id: 'composition',
        type: 'options',
        values: [{name: 'Status badge', id: 'statusBadge'}],
    },
    {
        name: 'Result',
        id: 'result',
        type: 'union',
        values: [
            {
                name: 'Reduction',
                id: 'reduction',
            },
            {
                name: 'Growth',
                id: 'growth',
            },
        ],
    },
    {
        name: 'Status',
        id: 'status',
        type: 'union',
        hideGroup: (exampleState: any) => {
            return exampleState.statusBadge === false;
        },
        values: [
            {
                name: 'Positive (indicates good result)',
                id: 'positive',
            },
            {
                name: 'Negative (indicates bad result)',
                id: 'negative',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

const variants = {
    minimal: {
        heading: 'New Subscribers',
        id: 'new-subscribers',
        periodOfTime: '30 days',
        comparisonDataAGrowth: {value: 140086, percentage: 0.17700655912117125},
        comparisonDataAReduction: {value: 140086, percentage: 0.17700655912117125},
        comparisonDataB: {value: 0, percentage: 0},
        statusBadgeData: {
            value: 4.99,
        },
    },
    half: {
        heading: 'New Subscribers',
        id: 'new-subscribers',
        periodOfTime: '30 days',
        comparisonDataAReduction: {value: 156608, percentage: 40.01},
        comparisonDataAGrowth: {value: 156608, percentage: 49.99},
        comparisonDataB: {value: 160009, percentage: 45},
        statusBadgeData: {
            value: 4.99,
        },
    },
    full: {
        heading: 'Emails opened',
        id: 'emails-opened',
        periodOfTime: '120 days',
        comparisonDataAReduction: {value: 34567890, percentage: 91},
        comparisonDataAGrowth: {value: 34567890, percentage: 99},
        comparisonDataB: {value: 467, percentage: 95},
        statusBadgeData: {
            value: 4,
        },
    },
};

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const ActivityGaugeExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        variants: 'full',
        status: 'positive',
        result: 'reduction',
        statusBadge: true,
    });

    const activityGaugeData = variants[exampleState.variants];

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];

            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <ActivityGauge
                                heading={activityGaugeData.heading}
                                id={activityGaugeData.id}
                                periodOfTime={activityGaugeData.periodOfTime}
                                comparisonDataA={
                                    exampleState.result === 'growth'
                                        ? activityGaugeData.comparisonDataAGrowth
                                        : activityGaugeData.comparisonDataAReduction
                                }
                                comparisonDataB={activityGaugeData.comparisonDataB}
                                statusBadgeSlot={
                                    exampleState.statusBadge ? (
                                        <StatusBadge
                                            id="activity-gauge-example"
                                            data={{
                                                ...activityGaugeData.statusBadgeData,
                                                result: exampleState.result,
                                                status: exampleState.status,
                                            }}
                                        />
                                    ) : (
                                        undefined
                                    )
                                }
                            />
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                hiddenProps={['variants']}
                name="ActivityGauge"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {ActivityGauge} from '@cmds/activity-gauge';
import {StatusBadge} from '@cmds/status-badge';

const Example = () => {
    return (
        <ActivityGauge
            heading="${activityGaugeData.heading}" 
            id="${activityGaugeData.id}" 
            periodOfTime="${activityGaugeData.periodOfTime}" 
            comparisonDataA={${JSON.stringify(
                exampleState.result === 'growth'
                    ? activityGaugeData.comparisonDataAGrowth
                    : activityGaugeData.comparisonDataAReduction
            )}}
            comparisonDataB={${JSON.stringify(activityGaugeData.comparisonDataB)}}${
                    exampleState.statusBadge
                        ? `
            statusBadgeSlot={
                <StatusBadge
                    id="activity-gauge-example"
                    data={${JSON.stringify({
                        ...activityGaugeData.statusBadgeData,
                        result: exampleState.result,
                        status: exampleState.status,
                    })}}
                />} `
                        : ''
                }
        />);
}

export {Example};`}
            />
        </div>
    );
};

export {ActivityGaugeExamples};
