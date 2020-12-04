import React, {Component, useState} from 'react';
import {Tag} from '../src/Tag';
import {TagGroup, TagAddButton} from '../src/index';
import {Link} from 'react-router-dom';
import {staticExamples} from './StaticExamples';


const controls = [
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Disabled',
                id: 'disabled',
            },
            {
                name: 'Dismissible',
                id: 'dismissible',
            },
            {
                name: 'Linkable tag',
                id: 'hasRouter',
            },
        ],
    },
];


const controlSetup = {
    controls,
    defaultState: {
        disabled: false,
        dismissible: false,
        hasRouter: false,
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div style={{width: '100%'}}>
            <Tag
                ariaLabel="Newsletters"
                id="newsletter"
                isDisabled={exampleState.disabled}
                isDismissible={exampleState.dismissible}
                onDismiss={() => {
                    console.log('dismissed!');
                }}>
                {exampleState.hasRouter ? (
                    <React.Fragment>
                        <Link to="/">Newsletters</Link>
                    </React.Fragment>
                ) : (
                    'Newsletters'
                )}
            </Tag>
        </div>
    )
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
