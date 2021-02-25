import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Spinner} from '@cmds/spinner';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Size',
        id: 'size',
        type: 'union',
        values: [
            {
                name: 'Small (default)',
                id: 'small',
                default: true,
            },
            {
                name: 'Large',
                id: 'large',
            },
            {
                name: 'Full',
                id: 'full',
            },
        ],
    },
];

const SpinnerExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        size: 'small',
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
                                {exampleState.size === 'full' ? (
                                    <div style={{height: '30rem', width: '100%', position: 'relative'}}>
                                        <Spinner {...{...exampleState}} />
                                    </div>
                                ) : (
                                    <Spinner {...{...exampleState}} />
                                )}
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
                name="Spinner"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={[]}
                mappedOptions={{}}
                overrideOutput={`
import React, {useState} from 'react';
import {Spinner} from '@cmds/spinner';

const Example = () => {
    ${
        exampleState.size === 'full'
            ? `/** Use a CSS class; inline style and background for demonstration only */
    `
            : ``
    }
    return (
        ${
            exampleState.size === 'full'
                ? `<div style={{height: '30rem', width: '100%', position: 'relative'}}>
            <Spinner size="full" />
        </div>`
                : `<Spinner size="${exampleState.size}" />`
        }
    );
}

export {Example};`}
            />
        </div>
    );
};

export {SpinnerExamples};
