import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Button} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Choice} from '@cmds/choice';
import {Spacing} from '@cmds/spacing';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Radio',
                id: 'radio',
                disableRule: (exampleState: any) => {
                    return exampleState.appearance === 'list' || exampleState.isCheckboxVisible === true;
                },
            },
            {
                name: 'Checkbox',
                id: 'checkbox',
            },
        ],
    },
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
                disableRule: (exampleState: any) => {
                    return exampleState.isCheckboxVisible === true;
                },
            },
            {
                name: 'List',
                id: 'list',
                disableRule: (exampleState: any) => {
                    return exampleState.type === 'radio' || exampleState.isCheckboxVisible === true;
                },
                enableRule: (event: any, exampleState: any) => {
                    return {type: 'checkbox'};
                },
            },
            {
                name: 'Panel',
                id: 'panel',
                disableRule: (exampleState: any) => {
                    return exampleState.isCheckboxVisible === true;
                },
            },
            {
                name: 'Compact panel',
                id: 'compact-panel',
            },
        ],
    },

    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Checkbox visible',
                id: 'isCheckboxVisible',
                disableRule: (exampleState: any) => {
                    return exampleState.appearance !== 'compact-panel';
                },
            },
            {
                name: 'Horizontal',
                id: 'isHorizontal',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [
    {
        prop: 'appearance',
        value: 'none',
        override: {
            appearance: null,
            label: 'Apples',
        },
    },
    {
        prop: 'appearance',
        value: 'list',
        override: {
            label: 'Apples',
        },
    },
    {
        prop: 'appearance',
        value: 'panel',
        override: {
            label: 'Apples',
        },
    },
    {
        prop: 'appearance',
        value: 'compact-panel',
        override: {
            label: 'Apples',
        },
    },
    {
        prop: 'isCheckboxVisible',
        value: false,
        override: {
            isCheckboxVisible: null,
        },
    },
    {
        prop: 'isCheckboxVisible',
        value: true,
        override: {
            isCheckboxVisible: true,
        },
    },
];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const ChoiceExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'none',
        type: 'checkbox',
        isCheckboxVisible: false,
        isHorizontal: false,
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

    const horizontalParentStyles = {
        width: '700px',
        display: 'grid',
        gridGap: '8px',
        gridTemplateColumns: '1fr 1fr 1fr',
    };

    const parentStyles = exampleState.isHorizontal
        ? horizontalParentStyles
        : {display: 'grid', gridGap: '8px', width: '350px'};

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={parentStyles}>
                                <div>
                                    <Choice
                                        {...{
                                            appearance: exampleState.appearance,
                                            type: exampleState.type,
                                            isCheckboxVisible: exampleState.isCheckboxVisible,
                                        }}
                                        onChange={() => {}}
                                        name="edibles"
                                        label="Apples"
                                        id="example-choice-1"
                                    />
                                </div>
                                <div>
                                    <Choice
                                        {...{
                                            appearance: exampleState.appearance,
                                            type: exampleState.type,
                                            isCheckboxVisible: exampleState.isCheckboxVisible,
                                        }}
                                        onChange={() => {}}
                                        name="edibles"
                                        label="Pears"
                                        id="example-choice-2"
                                    />
                                </div>
                                <div>
                                    <Choice
                                        {...{
                                            appearance: exampleState.appearance,
                                            type: exampleState.type,
                                            isCheckboxVisible: exampleState.isCheckboxVisible,
                                        }}
                                        onChange={() => {}}
                                        name="edibles"
                                        label="Bananas"
                                        id="example-choice-3"
                                    />
                                </div>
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
                name="Choice"
                hiddenProps={['isHorizontal']}
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                alwaysRenderProps={`
    onChange={(event) => {
        console.log('checked: ', event.currentTarget.checked);
    }}`}
                mappedOptions={mappedOptions}
            />
        </div>
    );
};

export {ChoiceExamples};
