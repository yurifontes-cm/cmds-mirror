import React, {Component} from 'react';
import {FormHint} from '../src';
import {Button} from '@cmds/button';
import './Preview.css';

const controls = [
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'With button link',
                id: 'button-link',
            },
            {
                name: 'With regular link',
                id: 'regular-link',
            },
            {
                name: 'Error state',
                id: 'error-state',
            },
            {
                name: 'No block spacing',
                id: 'no-block-spacing',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'options',
        values: [
            {
                name: 'Custom theme',
                id: 'hasTheme',
            },
        ],
    }
];

const controlSetup = {
    controls,
    defaultState: {
        type: 'default',
    }
}

const InteractiveExample = ({controlState: exampleState}) => {
    const formHintText = {
        'default': 'Include all details',
        'button-link':
            <React.Fragment>
                An effective subject line will boost your open rates.{' '}
                <Button appearance="link-secondary" onClick={() => {console.log('hello')}}>View latest</Button>
            </React.Fragment>,
        'regular-link':
            <React.Fragment>
                Control the preview text that appears in most inboxes. <a href="#">Learn more</a>
            </React.Fragment>,
        'error-state': 'Please type a response',
        'no-block-spacing': 'Type a response'
    }

    const isInvalid = exampleState.type === 'error-state';
    const isBlock = exampleState.type !== 'no-block-spacing';

    return (
        <div className={exampleState.hasTheme && 'c-preview-form-hint-theme'} style={{width: '100%'}}>
            <div style={{padding: '1rem', backgroundColor: '#666'}} />
                <FormHint
                    id="preview-form-hint"
                    description={!isInvalid && formHintText[exampleState.type]}
                    errorMessage={isInvalid && formHintText[exampleState.type]}
                    isInvalid={isInvalid && true}
                    block={!isBlock && false}
                />
            <div style={{padding: '1rem', backgroundColor: '#666'}} />
        </div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
];

export {examples};
