import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Lozenge} from '@cmds/lozenge';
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
                name: 'Light',
                id: 'light',
                default: true,
            },
            {
                name: 'Dark',
                id: 'dark',
            },
            {
                name: 'Outline',
                id: 'outline',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'Attributes',
        type: 'options',
        values: [
            {
                name: 'Uppercase (default)',
                id: 'isUppercase',
            },
            {
                name: 'Custom theme',
                id: 'customTheme',
            },
        ],
    },
];

const conditionalProperties: ConditionalProperty[] = [];

const mappedOptions: {[key: string]: (state: any) => void} = {};

const LozengeExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'light',
        isUppercase: true,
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

    const lozengeText = (appearance: string) => {
        let lozengeText = '';

        switch (appearance) {
            case 'dark':
                lozengeText = 'New tier';
                break;
            default:
                lozengeText = 'Developer';
        }

        return lozengeText;
    };

    const theme = exampleState.customTheme
        ? {
              backgroundColor: 'peachpuff',
              color: '#444',
          }
        : undefined;

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <Lozenge
                                {...{
                                    isUppercase: exampleState.isUppercase,
                                    theme,
                                    ...exampleState,
                                }}>
                                {lozengeText(exampleState.appearance)}
                            </Lozenge>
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
                name="Lozenge"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Lozenge} from '@cmds/lozenge';

const Example = () => {
    return (
        <Lozenge ${
            exampleState.customTheme
                ? `
            theme={${JSON.stringify(theme, null, '\t')}}
            `
                : ``
        }
            appearance="${exampleState.appearance}"${
                    exampleState.isUppercase
                        ? `
            isUppercase={${exampleState.isUppercase}}`
                        : ''
                }>
            ${lozengeText(exampleState.appearance)}
        </Lozenge>
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {LozengeExamples};
