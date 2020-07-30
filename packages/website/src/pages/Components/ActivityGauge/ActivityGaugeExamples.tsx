import React, {Component, useState, useEffect} from 'react';
import {ActivityGauge} from '@cmds/activity-gauge';
import {Button} from '@cmds/button';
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
                name: '0%',
                id: 'empty',
            },
            {
                name: '50%',
                id: 'half',
            },
            {
                name: '99%',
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
        value: 'empty',
        override: {
            // variants: null,
            comparisonPercentage: 0,
            comparisonValue: 160009,
            heading: 'New subscribers',
            id: 'new-subscribers',
            periodOfTime: '30 days',
            statusBadgeResult: 'reduction',
            statusBadgeStatus: 'positive',
            statusBadgeValue: 4.99,
            value: 156608,
            valuePercentage: 0,
        },
    },
    {
        prop: 'variants',
        value: 'half',
        override: {
            // variants: null,
            comparisonPercentage: 40,
            comparisonValue: 160009,
            heading: 'New subscribers',
            id: 'new-subscribers',
            periodOfTime: '30 days',
            statusBadgeResult: 'reduction',
            statusBadgeStatus: 'positive',
            statusBadgeValue: 4.99,
            value: 156608,
            valuePercentage: 50,
        },
    },
    {
        prop: 'variants',
        value: 'full',
        override: {
            // variants: null,
            comparisonPercentage: 95,
            comparisonValue: 467,
            heading: 'Emails opened',
            id: 'emails-opened',
            periodOfTime: '120 days',
            statusBadgeResult: 'growth',
            statusBadgeStatus: 'negative',
            statusBadgeValue: 39,
            value: 34567890,
            valuePercentage: 99,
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
        empty: (
            <ActivityGauge
                comparisonPercentage={0}
                comparisonValue={160009}
                heading="New subscribers"
                id="new-subscribers"
                periodOfTime="30 days"
                statusBadgeResult="reduction"
                statusBadgeStatus="positive"
                statusBadgeValue={4.99}
                value={156608}
                valuePercentage={0}
            />
        ),
        half: (
            <ActivityGauge
                comparisonPercentage={40}
                comparisonValue={160009}
                heading="New subscribers"
                id="new-subscribers"
                periodOfTime="30 days"
                statusBadgeResult="reduction"
                statusBadgeStatus="positive"
                statusBadgeValue={4.99}
                value={156608}
                valuePercentage={50}
            />
        ),
        full: (
            <ActivityGauge
                comparisonPercentage={95}
                comparisonValue={467}
                heading="Emails opened"
                id="emails-opened"
                periodOfTime="120 days"
                statusBadgeResult="growth"
                statusBadgeStatus="negative"
                statusBadgeValue={39}
                value={34567890}
                valuePercentage={99}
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
            />
        </div>
    );
};

export {ActivityGaugeExamples};
