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
        ],
    },
    {
        name: 'Label type',
        id: 'labelType',
        type: 'union',
        values: [
            {
                name: 'Not linked',
                id: 'none',
            },
            {
                name: 'Link with router',
                id: 'router',
            },
            {
                name: 'Button element',
                id: 'button',
            },
            {
                name: 'Anchor',
                id: 'anchor',
            },
            {
                name: 'Span element test',
                id: 'span-test',
            },
        ],
    },
];


const controlSetup = {
    controls,
    defaultState: {
        disabled: false,
        dismissible: false,
        labelType: 'router',
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    const getLabelInner = {
        'none':
            'Newsletters',
        'router':
            <Router>
                {/* the use of NavLink is literally just so the example works! */}
                <NavLink to="/">Newsletters</NavLink>
            </Router>,
        'button':
            <button onClick={() => console.log('clicked button')}>
                Newsletter button
            </button>,
        'anchor':
            <a href="#">
                Link link
            </a>,
        'span-test':
            <span>Newsletters</span>,
    }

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
                {getLabelInner[exampleState.labelType]}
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
