import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {StatusBadge} from '@cmds/status-badge';
import {Button} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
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

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const StatusBadgeExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        status: 'positive',
        result: 'growth',
        badgeValue: 'fifty',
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

    const badgeValueProps: {[key: string]: number} = {
        zero: 0.0,
        fifty: 50,
    };

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div className="cmds-g-layout-grouping">
                                <StatusBadge
                                    badgeValue={
                                        exampleState.status === 'empty'
                                            ? undefined
                                            : badgeValueProps[exampleState.badgeValue]
                                    }
                                    status={exampleState.status === 'neutral-value' ? 'neutral' : exampleState.status}
                                    id="status-badge-example"
                                    result={exampleState.result}
                                />
                                {/* <StatusBadge
                                    badgeValue={2}
                                    id="negative-growth"
                                    result="growth"
                                    status="negative"
                                />
                                <StatusBadge
                                    badgeValue={8.6}
                                    id="positive-reduction-value"
                                    result="reduction"
                                    status="positive"
                                /> */}
                            </div>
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
                hiddenProps={['badgeValue', 'status']}
                name="StatusBadge"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                alwaysRenderProps={`${
                    exampleState.status !== 'empty' && `\n\t{exampleState.badgeValue}`
                        ? `\n\tbadgeValue={${badgeValueProps[exampleState.badgeValue]}}`
                        : ''
                }${
                    exampleState.status === 'neutral-value'
                        ? '\n\tstatus="neutral"'
                        : `\n\tstatus="${exampleState.status}"`
                }
            `}
            />
        </div>
    );
};

export {StatusBadgeExamples};
