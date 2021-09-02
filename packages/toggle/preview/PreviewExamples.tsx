import React, {Component} from 'react';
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
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'Light (default)',
                id: 'light',
            },
            {
                name: 'Dark',
                id: 'dark',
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
        theme: 'light',
    },
}


const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <Toggle
            {...{
                hideLabel: exampleState.hideLabel,
                disabled: exampleState.isDisabled,
                appearance: exampleState.appearance,
                theme: exampleState.theme,
                ...exampleState,
            }}
            id="example-toggle"
            name="email-notifications"
            label="Email notifications for updates"
            onChange={(event) => {
                console.log('Toggle clicked', event.currentTarget.checked);
            }}
        />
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
