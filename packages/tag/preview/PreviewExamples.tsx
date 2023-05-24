import React, {Component, useState} from 'react';
import {Tag} from '../src/Tag';
import {TagGroup, TagAddButton} from '../src/index';
import {HashRouter as Router, NavLink} from 'react-router-dom';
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
                    <Router>
                        {/* the use of NavLink is literally just so the example works! */}
                        <NavLink to="/">Newsletters</NavLink>
                    </Router>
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
