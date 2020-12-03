import React, {Component, useState} from 'react';

import {EditInline} from '../src';
import {staticExamples} from './StaticExamples';

const InteractiveExample = ({controlState: exampleState}) => {

    const [inputState, setInputState] = useState('My first campaign');

    return (
        <EditInline
            editButtonText="Rename"
            id="default"
            label="Name your campaign"
            onChange={(event) => {
                const {currentTarget} = event;

                setInputState(currentTarget.value);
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
