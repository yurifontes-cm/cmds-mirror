import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Tabs, Tab} from '@cmds/tabs';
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
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Dark',
                id: 'dark',
            },
            {
                name: 'Bright',
                id: 'bright',
            },
            {
                name: 'Lozenge',
                id: 'lozenge',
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
                id: 'supplementaryText',
            },
            {
                name: 'No top spacing in Tab',
                id: 'noTopSpacing',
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

const TabsExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'dark',
        supplementaryText: false,
        noTopSpacing: false,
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

    //

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={{width: '100%'}}>
                                <Tabs
                                    id="example-tabs"
                                    label="UI Services"
                                    onSelect={(index, tabId) => {
                                        console.log('you selected number: ', index);
                                        console.log('it has an id of: ', tabId);
                                    }}
                                    {...{
                                        appearance: exampleState.appearance,
                                    }}>
                                    <Tab
                                        topSpacing={exampleState.noTopSpacing ? 'none' : undefined}
                                        id="example-ryan"
                                        title="Ryan Yu"
                                        supplementaryText={exampleState.supplementaryText && '2017'}>
                                        Ryan likes basketball
                                    </Tab>
                                    <Tab
                                        topSpacing={exampleState.noTopSpacing ? 'none' : undefined}
                                        id="example-chris"
                                        title="Chris Wright"
                                        supplementaryText={exampleState.supplementaryText && '2015'}>
                                        Chris likes avocado
                                    </Tab>
                                    <Tab
                                        topSpacing={exampleState.noTopSpacing ? 'none' : undefined}
                                        id="example-georgie"
                                        title="Georgie Cooke"
                                        supplementaryText={exampleState.supplementaryText && '2015'}>
                                        Georgie likes blue
                                    </Tab>
                                </Tabs>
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
                hiddenProps={['supplementaryText', 'noTopSpacing']}
                name="Tabs"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Tabs, Tab} from '@cmds/tabs';

const Example = () => {

    const [selectedTab, setSelectedTab] = useState('');

    return (
        <Tabs
            activeTab={selectedTab}
            id="example-tabs"
            appearance="${exampleState.appearance}"
            onSelect={(index, tabId) => {

                setSelectedTab(index);
                
                console.log('you selected number: ', index);
                console.log('it has an id of: ', tabId);
            }}
            label="UI Services">
            <Tab
                id="example-tabs-ryan"
                title="Ryan Yu"${
                    exampleState.supplementaryText
                        ? `
                supplementaryText="2017"`
                        : ''
                } ${
                    exampleState.noTopSpacing
                        ? `
                topSpacing="none"`
                        : ''
                }
            >
                Ryan likes basketball
            </Tab>
            <Tab
                id="example-tabs-chris"
                title="Chris Wright"${
                    exampleState.supplementaryText
                        ? `
                supplementaryText="2015"`
                        : ''
                } ${
                    exampleState.noTopSpacing
                        ? `
                topSpacing="none"`
                        : ''
                }
            >
                Chris likes avocado
            </Tab>
            <Tab
                id="example-tabs-georgie"
                title="Georgie Cooke"${
                    exampleState.supplementaryText
                        ? `
                supplementaryText="2015"`
                        : ''
                } ${
                    exampleState.noTopSpacing
                        ? `
                topSpacing="none"`
                        : ''
                }
            >
                Georgie likes blue
            </Tab>
        </Tabs>
    );
}

export {Example};`}
            />
        </div>
    );
};

export {TabsExamples};
