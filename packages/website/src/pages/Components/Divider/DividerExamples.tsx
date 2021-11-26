import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Usage',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Divider only',
                id: 'component',
            },
            {
                name: 'With Spacing component',
                id: 'with-spacing',
            }
        ]
    },
    {
        name: 'Spacing',
        id: 'spacing',
        type: 'select',
        viewCategories: ['component'],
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
        viewCategory: 'component',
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
                        isResizable={true}
                        componentSlot={
                            exampleState.viewCategory === 'component' ? (
                                <div>
                                    <p>A divider appears below this paragraph.</p>
                                    <Divider
                                        {...{
                                            ...exampleState,
                                        }}
                                        spacing={exampleState.spacing}
                                    />
                                    <p>It is used to separate content.</p>
                                </div>
                            ) : (
                                <Spacing between="large">
                                    <p>Avoid compounding spacing by setting Divider spacing to <code>none</code> when
                                    using <code>between</code> in the Spacing component.</p>
                                    <p>A divider appears below this paragraph.</p>
                                    <Divider spacing="none" />
                                    <p>Spacing between text and the divider is controlled with <code>&lt;Spacing between="large"&gt;</code>.</p>
                                </Spacing>
                            )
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
import {Divider} from '@cmds/divider'; ${exampleState.viewCategory === 'with-spacing' ? `
import {Spacing} from '@cmds/spacing';` : ''}

const Example = () => {
    return (
        ${exampleState.viewCategory === 'with-spacing' ? `<Spacing between="large">
            <p>Text</p>
            <p>Text</p>
            <Divider />
            <p>Text</p>
        </Spacing>` : `<Divider${exampleState.spacing !== 'none' ? ` spacing="${exampleState.spacing}"` : ''} />`}
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {DividerExamples};
