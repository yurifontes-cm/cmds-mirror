import React, {Component, useState} from 'react';

import {EditInline} from '../src';
import {staticExamples} from './StaticExamples';

const InteractiveExample = ({controlState: exampleState}) => {

    const {type} = exampleState;

    const [inputState, setInputState] = useState('My first campaign');

    return (
        <div style={{}}>
        <EditInline
            buttonText="Rename"
            id="default"
            ariaLabel="Name your campaign"
            onSave={(text: string) => {
                setInputState(text);
            }}
            type={type}
            value={inputState}
            isInvalid={exampleState.isInvalid}
        />
        </div>
    )
}

const controls = [
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                id: 'basic',
                name:' Basic',
            },
            {
                id: 'confirm',
                name: 'Confirm',
            }
        ]
    },
    {
        name: 'Variants',
        id: 'variants',
        type: 'options',
        values: [
            {
                name: 'Invalid state',
                id: 'isInvalid',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        isInvalid: false,
        type: 'confirm',
    },
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    ...staticExamples,
];

export {examples};
