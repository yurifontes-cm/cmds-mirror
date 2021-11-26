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
                name: 'readonly',
                id: 'readonly',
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
const conditionalProperties: ConditionalProperty[] = [];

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
                        isResizable={true}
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
                                        readOnly: exampleState.readonly,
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
                name="Textarea"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Textarea} from '@cmds/textarea';

const Example = () => {

    const [textValue, setTextValue] = useState('');

    return (
        <Textarea
            id="favorite-cmds-component"
            label="Favourite CMDS component and why" ${
                !exampleState.hasLabel
                    ? `
            hideLabel={true}`
                    : ''
            } ${
                    exampleState.height !== 'default'
                        ? `
            height="${exampleState.height}"`
                        : ''
                } ${
                    exampleState.disabled
                        ? `
            disabled={true}`
                        : ''
                } ${
                    exampleState.readonly
                        ? `
            readonly={true}`
                        : ''
                } ${
                    exampleState.required
                        ? `
            required={true}`
                        : ''
                } ${
                    exampleState.isCounterVisible
                        ? `
            maxLength={500}
            isCounterVisible={true}`
                        : ''
                } ${
                    exampleState.isInvalid
                        ? `
            errorMessage="Sorry, you need a better description"
            isInvalid={true}`
                        : ''
                } ${
                    exampleState.hasPlaceholder
                        ? `
            placeholder="The Button! It’s easy to use"`
                        : ''
                } ${
                    exampleState.hasDescription
                        ? `
            description="This can give us ideas on how to improve"`
                        : ''
                }
            value={textValue}
            onChange={(event) => {
                setTextValue(event.currentTarget.value);
            }}
        />
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {TextareaExamples};
