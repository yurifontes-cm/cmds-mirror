import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Button} from '@cmds/button';
import {BarChart} from '@cmds/bar-chart';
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
        name: 'Variants',
        id: 'variants',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'More data',
                id: 'more',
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
        value: 'default',
        override: {
            variants: null,
        },
    },
    {
        prop: 'variants',
        value: 'more',
        override: {
            variants: null,
        },
    },
];

const defaultData = [
    {
        id: 'a',
        maxValue: 100,
        value: 90,
    },
    {
        id: 'b',
        maxValue: 1000,
        value: 800,
    },
    {
        id: 'c',
        maxValue: 100,
        value: 5,
    },
    {
        id: 'd',
        maxValue: 100,
        value: 23,
    },
];

const moreData = [
    {
        id: 'a',
        maxValue: 1000,
        value: 960,
    },
    {
        id: 'b',
        maxValue: 1000,
        value: 800,
    },
    {
        id: 'c',
        maxValue: 100,
        value: 50,
    },
    {
        id: 'd',
        maxValue: 100,
        value: 63,
    },
    {
        id: 'e',
        maxValue: 100,
        value: 87,
    },
    {
        id: 'f',
        maxValue: 100,
        value: 24,
    },
    {
        id: 'g',
        maxValue: 1000,
        value: 550,
    },
    {
        id: 'h',
        maxValue: 100,
        value: 78,
    },
    {
        id: 'i',
        maxValue: 1000,
        value: 887,
    },
    {
        id: 'j',
        maxValue: 100,
        value: 78,
    },
    {
        id: 'k',
        maxValue: 100,
        value: 14,
    },
];
/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const BarChartExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        variants: 'default',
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
        default: <BarChart data={defaultData} />,
        more: <BarChart data={moreData} />,
    };

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={<div style={{width: '100%'}}>{gaugeExampleRender[exampleState.variants]}</div>}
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
                name="BarChart"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                alwaysRenderProps={`data={${JSON.stringify(
                    exampleState.variants === 'default' ? defaultData : moreData
                )}}`}
            />
        </div>
    );
};

export {BarChartExamples};
