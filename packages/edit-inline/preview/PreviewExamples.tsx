import React, {Component, useState} from 'react';

import {EditInline} from '../src';
import {staticExamples} from './StaticExamples';

const InteractiveExample = ({controlState: exampleState}) => {

    const {type, hasButtonText} = exampleState;

    const [inputState, setInputState] = useState('Newsletter January 2022');
    const [isTextPrinted, setTextPrinted] = useState(false);

    const onExampleExit = () => {
        setTextPrinted(true);
    }

    const showMessage = {
        'basic': <p>Before exiting, you typed: <span style={{color: 'dodgerblue'}}>
                {inputState}
            </span></p>,
        'confirm': <p>You edited the field, but then escaped. 🏰 Your change was not saved.</p>
    }

    return (
        <div>
            <p style={{marginBottom: '2rem'}}>Intro text before component</p>
            <EditInline
                buttonText={hasButtonText ? 'Rename' : undefined}
                id="default"
                ariaLabel="Name your campaign"
                onSave={(text: string) => {
                    setTextPrinted(false);
                    setInputState(text);
                }}
                onExit={exampleState.shouldPrintOnExit ? () => onExampleExit() : undefined}
                type={type}
                value={inputState}
                isInvalid={exampleState.isInvalid}
            />
            {(exampleState.shouldPrintOnExit && isTextPrinted) && (
                <div style={{paddingTop: '16px'}}>
                    {showMessage[type]}
                </div>
            )}
            <p style={{marginTop: '2rem'}}>Text after component</p>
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
                id: 'hasButtonText',
            },
            {
                name: 'Action on exit (click out or Esc)',
                id: 'shouldPrintOnExit',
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
