import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {FormLabel} from '@cmds/form-label';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Input} from '@cmds/input';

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
                name: 'Single',
                id: 'single',
            },
            {
                name: 'Multi',
                id: 'multi',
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

const FormLabelExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        type: 'single',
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

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <React.Fragment>
                                {exampleState.type === 'single' ? (
                                    <div>
                                        <FormLabel type="single" htmlFor="input-id">
                                            Campaign name
                                        </FormLabel>
                                        <textarea id="input-id" placeholder="this is a non-cmds textarea" />
                                    </div>
                                ) : null}
                                {exampleState.type === 'multi' ? (
                                    <fieldset>
                                        <FormLabel type="multi">Campaign details</FormLabel>
                                        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                            <Input label="Campaign Name" hideLabel={true} id="campaign-name" />
                                            <Input label="Campaign Ttype" hideLabel={true} id="campaign-type" />
                                        </div>
                                    </fieldset>
                                ) : null}
                            </React.Fragment>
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
                name="FormLabel"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {FormLabel} from '@cmds/form-label';

const Example = () => {
    return (
        ${exampleState.type === 'single' ? `<React.Fragment>` : `<fieldset>`}
            <FormLabel
                type="${exampleState.type}"${
                    exampleState.type === 'single'
                        ? `
                htmlFor="input-id"`
                        : ''
                }>
                ${exampleState.type === 'single' ? `Campaign name` : ''}${
                    exampleState.type === 'multi' ? `Campaign details` : ''
                }
            </FormLabel>
            ${
                exampleState.type === 'single'
                    ? `<textarea id="input-id" placeholder="this is a non-cmds textarea" />`
                    : ''
            }${
                    exampleState.type === 'multi'
                        ? `<div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                <Input label="Campaign Name" hideLabel={true} id="campaign-name" />
                <Input label="Campaign Ttype" hideLabel={true} id="campaign-type" />
            </div>`
                        : ''
                }
        ${exampleState.type === 'single' ? `</React.Fragment>` : `</fieldset>`}
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {FormLabelExamples};
