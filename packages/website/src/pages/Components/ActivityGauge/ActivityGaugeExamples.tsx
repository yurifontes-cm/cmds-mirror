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

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [
    {
        prop: 'variants',
        value: 'minimal',
        override: {
            heading: 'New subscribers',
            id: 'new-subscribers',
            periodOfTime: '30 days',
        },
    },
    {
        prop: 'variants',
        value: 'half',
        override: {
            heading: 'New subscribers',
            id: 'new-subscribers',
            periodOfTime: '30 days',
        },
    },
    {
        prop: 'variants',
        value: 'full',
        override: {
            heading: 'Emails opened',
            id: 'emails-opened',
            periodOfTime: '120 days',
        },
    },
];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const ActivityGaugeExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        variants: 'full',
    });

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

    const gaugeExampleRender: {[key: string]: any} = {
        minimal: (
            <ActivityGauge
                heading="New subscribers"
                id="new-subscribers"
                periodOfTime="30 days"
                comparisonDataA={{value: 140086, percentage: 0.17700655912117125}}
                comparisonDataB={{value: 0, percentage: 0}}
                statusBadgeSlot={
                    <StatusBadge
                        id="activity-gauge-example-1"
                        data={{
                            value: 4.99,
                            result: 'reduction',
                            status: 'positive'
                        }}
                    />
                }
            />
        ),
        half: (
            <ActivityGauge
                heading="New subscribers"
                id="new-subscribers"
                periodOfTime="30 days"
                comparisonDataA={{value: 156608, percentage: 50}}
                comparisonDataB={{value: 160009, percentage: 40}}
                statusBadgeSlot={
                    <StatusBadge
                        id="activity-gauge-example-2"
                        data={{
                            value: 4.99,
                            result: 'reduction',
                            status: 'positive'
                        }}
                    />
                }
            />
        ),
        full: (
            <ActivityGauge
                heading="Emails opened"
                id="emails-opened"
                periodOfTime="120 days"
                comparisonDataA={{value: 34567890, percentage: 99}}
                comparisonDataB={{value: 467, percentage: 95}}
                statusBadgeSlot={
                    <StatusBadge
                        id="activity-gauge-example-3"
                        data={{
                            value: 39,
                            result: 'growth',
                            status: 'negative'
                        }}
                    />
                }
            />
        ),
    };

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender componentSlot={gaugeExampleRender[exampleState.variants]} />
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
                alwaysRenderProps={`${exampleState.variants === 'minimal' ? `
    comparisonDataA={{value: 140086, percentage: 0.17700655912117125}}
    comparisonDataB={{value: 0, percentage: 0}}` : ''} ${exampleState.variants === 'half' ? `
    comparisonDataA={{value: 156608, percentage: 50}}
    comparisonDataB={{value: 160009, percentage: 40}}` : ''} ${exampleState.variants === 'full' ? `
    comparisonDataA={{value: 34567890, percentage: 99}}
    comparisonDataB={{value: 467, percentage: 95}}` : ''}`}
            />
        </div>
    );
};

export {ActivityGaugeExamples};
