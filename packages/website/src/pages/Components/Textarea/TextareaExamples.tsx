import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Textarea} from '@cmds/textarea';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Height',
        id: 'height',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Medium',
                id: 'medium',
            },
            {
                name: 'Large',
                id: 'large',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Required',
                id: 'required',
            },
            {
                name: 'Label',
                id: 'hasLabel',
            },
            {
                name: 'Placeholder',
                id: 'hasPlaceholder',
            },
            {
                name: 'Description',
                id: 'hasDescription',
            },
            {
                name: 'Error state',
                id: 'isInvalid',
            },
            {
                name: 'Disabled',
                id: 'disabled',
            },
            {
                name: 'Counter',
                id: 'isCounterVisible',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [
    {
        prop: 'isInvalid',
        value: true,
        override: {
            isInvalid: true,
            errorMessage: `Sorry, you need a better description`,
        },
    },
    {
        prop: 'isInvalid',
        value: false,
        override: {
            isInvalid: null,
        },
    },
    {
        prop: 'height',
        value: 'default',
        override: {
            height: null,
        },
    },
    {
        prop: 'hasPlaceholder',
        value: true,
        override: {
            placeholder: `The Button! It’s easy to use`,
        },
    },
    {
        prop: 'hasDescription',
        value: true,
        override: {
            description: `This can give us ideas on how to improve`,
        },
    },
    {
        prop: 'isCounterVisible',
        value: true,
        override: {
            isCounterVisible: true,
            maxLength: 500,
        },
    },
    {
        prop: 'isCounterVisible',
        value: false,
        override: {
            isCounterVisible: null,
        },
    },
    {
        prop: 'hasLabel',
        value: false,
        override: {
            hideLabel: true,
        },
    },
    {
        prop: 'disabled',
        value: false,
        override: {
            disabled: null,
        },
    },
];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const TextareaExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        height: 'default',
        hasLabel: true,
        required: false,
        isInvalid: false,
        hasPlaceholder: true,
        hasDescription: true,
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

    const [textValue, setTextValue] = useState('');

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={{width: '100%'}}>
                                <Textarea
                                    onChange={(event) => {
                                        setTextValue(event.currentTarget.value);
                                    }}
                                    value={textValue}
                                    id="textarea-example"
                                    label="Favourite CMDS component and why"
                                    {...{
                                        required: exampleState.required,
                                        hideLabel: !exampleState.hasLabel,
                                        placeholder: exampleState.hasPlaceholder && 'The Button! It’s easy to use',
                                        description:
                                            exampleState.hasDescription && 'This can give us ideas on how to improve',
                                        errorMessage: exampleState.isInvalid && 'Sorry, you need a better description',
                                        disabled: exampleState.disabled,
                                        isInvalid: exampleState.isInvalid,
                                        isCounterVisible: exampleState.isCounterVisible,
                                        maxLength: exampleState.isCounterVisible && 500,
                                        height: exampleState.height,
                                    }}
                                />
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
                hiddenProps={['hasDescription', 'hasLabel', 'hasPlaceholder']}
                name="Textarea"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                alwaysRenderProps={`
    label="Favourite CMDS component and why"
    value={"${textValue}"}
    onChange={(event) => {
        console.log('event' , event.currentTarget.value);
    }}
`}
            />
        </div>
    );
};

export {TextareaExamples};
