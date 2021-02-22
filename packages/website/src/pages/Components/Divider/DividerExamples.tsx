import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Divider} from '@cmds/divider';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Spacing',
        id: 'spacing',
        type: 'union',
        values: [
            {
                name: 'Tiny',
                id: 'tiny',
            },
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Base',
                id: 'base',
            },
            {
                name: 'Medium',
                id: 'medium',
            },
            {
                name: 'Large',
                id: 'large',
            },
            {
                name: 'X-Large',
                id: 'x-large',
            },
            {
                name: 'XX-Large',
                id: 'xx-large',
            },
            {
                name: 'None (default)',
                id: 'none',
                default: true,
            },
        ],
    },
];

const DividerExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        spacing: 'none',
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
                            <div>
                                A divider appears below this paragraph.
                                <Divider
                                    {...{
                                        ...exampleState,
                                    }}
                                    spacing={exampleState.spacing}
                                />
                                It is used to separate content.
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
                name="Divider"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={[]}
                mappedOptions={{}}
                overrideOutput={`
import React, {useState} from 'react';
import {Divider} from '@cmds/divider';

const Example = () => {
    return (
        <Divider${exampleState.spacing !== 'none' ? ` spacing="${exampleState.spacing}"` : ''} />
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {DividerExamples};
