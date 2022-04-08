import React, {Component, useState} from 'react';

import {EditInline} from '../src';
import {staticExamples} from './StaticExamples';

const InteractiveExample = ({controlState: exampleState}) => {

    const {type, hasButtonText} = exampleState;

    const [inputState, setInputState] = useState('My first campaign');

    const onExampleExit = (input) => {
        console.log('you typed in', input, 'when you escaped')
    }

    return (
        <div style={{}}>
            <EditInline
                buttonText={hasButtonText ? 'Rename' : undefined}
                id="default"
                ariaLabel="Name your campaign"
                onSave={(text: string) => {
                    setInputState(text);
                }}
                onExit={() => onExampleExit(inputState)}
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
            },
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
            {
                name: 'Rename button',
                id: 'hasButtonText'
            }
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        isInvalid: false,
        type: 'confirm',
        hasButtonText: true,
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
