import React, {Component, useState} from 'react';

import {EditInline} from '../src';
import {staticExamples} from './StaticExamples';

const InteractiveExample = ({controlState: exampleState}) => {

    const {isBasic} = exampleState;

    const [inputState, setInputState] = useState('My first campaign');

    return (
        <EditInline
            buttonText="Rename"
            id="default"
            ariaLabel="Name your campaign"
            onSave={(text: string) => {
                setInputState(text);
            }}
            type={isBasic ? 'basic' : 'confirm'}
            value={inputState}
            isInvalid={exampleState.isInvalid}
        />
    )
}

const controls = [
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
                name: 'Basic type',
                id: 'isBasic',
            }
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        isInvalid: false,
        isBasic: false,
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
