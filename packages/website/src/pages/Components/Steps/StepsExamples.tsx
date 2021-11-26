import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Steps} from '@cmds/steps';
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
        name: 'Composition',
        id: 'composition',
        type: 'union',
        values: [
            {
                name: 'Fully completed',
                id: 'completed',
            },
            {
                name: 'In progress',
                id: 'progress',
            },
            {
                name: 'All inactive',
                id: 'inactive',
            },
        ],
    },
    {
        name: 'Spacing',
        id: 'spacing',
        type: 'select',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Tiny' ,
                id: 'tiny',
            },
            {
                name: 'Small' ,
                id: 'small',
            },
            {
                name: 'Base' ,
                id: 'base',
            },
            {
                name: 'Medium' ,
                id: 'medium',
            },
            {
                name: 'Large (default)' ,
                id: 'large',
            },
            {
                name: 'X-Large' ,
                id: 'x-large',
            },
            {
                name: 'XX-Large' ,
                id: 'xx-large',
            },
        ],
    }
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const StepsExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        composition: 'progress',
        spacing: 'large',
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

    const statusConfig: {[key: string]: any} = {
        completed: {
            step1: 'completed',
            step2: 'completed',
            step3: 'completed',
        },
        progress: {
            step1: 'completed',
            step2: 'active',
            step3: 'inactive',
        },
        inactive: {
            step1: 'inactive',
            step2: 'inactive',
            step3: 'inactive',
        },
    };

    const statusSetup = statusConfig[exampleState.composition];

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        componentSlot={
                            <div style={{width: '100%'}}>
                                <Steps spacing={exampleState.spacing} step={1} status={statusSetup.step1} title="Your domain">
                                    <div>@ripcurl.com.au</div>
                                </Steps>
                                <Steps spacing={exampleState.spacing} step={2} status={statusSetup.step2} title="DNS settings">
                                    <p>
                                        You (or someone else) will need access to your domain's DNS host to complete
                                        this.
                                    </p>
                                </Steps>
                                <Steps spacing={exampleState.spacing} step={3} status={statusSetup.step3} title="Confirmation" />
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
                name="Steps"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Steps} from '@cmds/steps';

const Example = () => {
    return (
        <React.Fragment>
            <Steps ${exampleState.spacing !== 'large' ? `spacing="${exampleState.spacing}" ` : ''}step={1} status="${statusSetup.step1}" title="Your domain">
                <p>@ripcurl.com.au</p>
            </Steps>
            <Steps ${exampleState.spacing !== 'large' ? `spacing="${exampleState.spacing}" ` : ''}step={2} status="${statusSetup.step2}" title="DNS settings">
                <p>You (or someone else) will need access to your domain's DNS host to complete this.</p>
            </Steps>
            <Steps ${exampleState.spacing !== 'large' ? `spacing="${exampleState.spacing}" ` : ''}step={3} status="${statusSetup.step3}" title="Confirmation" />
        </React.Fragment>
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {StepsExamples};
