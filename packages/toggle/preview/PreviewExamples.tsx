import React, {Component, useState} from 'react';
import {Toggle} from '../src/toggle';
import {staticExamples} from './StaticExamples';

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

const controlSetup = {
    controls,
    defaultState: {
        hideLabel: false,
        isDisabled: false,
        appearance: 'default',
        orientation: 'orientation-default',
    },
}


const InteractiveExample = ({controlState: exampleState}) => {

    const [toggleState, setToggleState] = useState(false);

    return (
        <div style={{display: 'flex'}}>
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
                onClick={(event) => {
                    setToggleState(!toggleState);
                }}
                onChange={(event) => {
                    console.log('Toggle clicked', event.currentTarget.checked);
                    setToggleState(event.currentTarget.checked);
                }}
                checked={toggleState}
            />
        </div>
    )
}


const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    ...staticExamples,
];

export {examples};
