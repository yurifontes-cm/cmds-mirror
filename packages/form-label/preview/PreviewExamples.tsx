import React, {Component} from 'react';
import {FormLabel} from '../src';

const controls = [
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Single',
                id: 'single',
            },
            {
                name: 'Multi',
                id: 'multi',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        type: 'single',
    }
}

const InteractiveExample = ({controlState: exampleState}) => {
    const labelText = {
        'single': 'Full name',
        'multi': 'Personal information'
    }

    return (
        <div style={{width: '100%'}}>
            <FormLabel type={exampleState.type}>
                {labelText[exampleState.type]}
            </FormLabel>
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
