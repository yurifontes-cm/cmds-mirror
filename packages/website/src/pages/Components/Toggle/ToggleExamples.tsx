import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Toggle} from '@cmds/toggle';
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
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Slider',
                id: 'slider',
            },
        ],
    },
    {
        name: 'Orientation',
        id: 'orientation',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'orientation-default',
            },
            {
                name: 'Reversed',
                id: 'reversed',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'Attributes',
        type: 'options',
        values: [
            {
                name: 'Hide label',
                id: 'hideLabel',
            },
            {
                name: 'Disabled',
                id: 'isDisabled',
            },
        ],
    },
];

const conditionalProperties: ConditionalProperty[] = [];

const mappedOptions: {[key: string]: (state: any) => void} = {};

const ToggleExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        hideLabel: false,
        isDisabled: false,
        appearance: 'default',
        orientation: 'orientation-default',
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
            filterKeys: [],
        });

    }, [exampleState]);

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        componentSlot={
                            <Toggle
                                {...{
                                    hideLabel: exampleState.hideLabel,
                                    disabled: exampleState.isDisabled,
                                    appearance: exampleState.appearance,
                                    ...exampleState,
                                }}
                                orientation={exampleState.orientation === 'orientation-default' ? 'default' : exampleState.orientation}
                                id="example-toggle"
                                name="email-notifications"
                                label="Email notifications for updates"
                                onChange={(event) => {
                                    console.log('Toggle clicked', event.currentTarget.checked);
                                }}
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
                name="Toggle"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Toggle} from '@cmds/toggle';

const Example = () => {

    const [isChecked, setChecked] = useState(false);

    return (
        <Toggle ${
            exampleState.appearance === 'slider'
                ? `
            appearance="slider"`
                : ''
        } ${exampleState.orientation === 'reversed'
                ? `
            orientation="reversed"`
                : ''
        } ${
                    exampleState.hideLabel
                        ? `
            hideLabel={true}`
                        : ''
                }${
                    exampleState.isDisabled
                        ? `
            disabled={true}`
                        : ''
                }
            id="example-toggle"
            name="email-notifications"
            label="Email notifications for updates"
            checked={isChecked}
            onChange={(event) => {
                setChecked(!isChecked);
            }}
            onClick={(event) => {
                // optionally you can use the onClick if you need to block the toggle
                // when using this with a fetch call and event.preventDefault();
                // there is an example of this in the Journeys 'on' switch
            }}
        />
    );
}

export {Example};`}
            />
        </div>
    );
};

export {ToggleExamples};
