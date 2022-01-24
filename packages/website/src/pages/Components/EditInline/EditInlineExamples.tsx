import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {EditInline} from '@cmds/edit-inline';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Types',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Confirm',
                id: 'confirm',
            },
            {
                name: 'Basic',
                id: 'basic',
            },
        ],
    },
    {
        name: 'Variants',
        id: 'variants',
        type: 'options',
        values: [
            {
                name: 'Has button text',
                id: 'hasButtonText',
            },
            {
                name: 'Invalid state',
                id: 'isInvalid',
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

const EditInlineExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        isInvalid: false,
        type: 'confirm',
        hasButtonText: true,
    });

    const [inputState, setInputState] = useState('My first campaign');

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
                        isResizable={true}
                        componentSlot={
                            <EditInline
                                buttonText={exampleState.hasButtonText ? `Rename` : undefined}
                                id="default"
                                ariaLabel="Name your campaign"
                                onSave={(textValue) => {
                                    setInputState(textValue);
                                }}
                                type={exampleState.type}
                                value={inputState}
                                isInvalid={exampleState.isInvalid}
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
                name="EditInline"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {EditInline} from '@cmds/edit-inline';

const Example = () => {

    const [textValue, setTextValue] = useState('');

    return (
        <EditInline${
            exampleState.isInvalid
                ? `
            isInvalid={${exampleState.isInvalid}}`
                : ''
        } 
            id="default"${exampleState.hasButtonText ? `
            buttonText="Rename"` : ``}
            type="${exampleState.type}"
            ariaLabel="Name your campaign"
            onSave={(text) => {
                setTextValue(text);
            }}
            value={textValue} 
        />
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {EditInlineExamples};
