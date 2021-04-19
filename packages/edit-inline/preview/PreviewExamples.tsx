import React, {Component, useState} from 'react';

import {EditInline} from '../src';
import {staticExamples} from './StaticExamples';

const InteractiveExample = ({controlState: exampleState}) => {

    const [inputState, setInputState] = useState('My first campaign');

    return (
        <EditInline
            buttonText="Rename"
            id="default"
            ariaLabel="Name your campaign"
            onSave={(text: string) => {
                setInputState(text);
            }}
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
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        isInvalid: false,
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
