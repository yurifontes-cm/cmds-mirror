import React, {Component} from 'react';
import {Spinner} from '../src';

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div>
            {exampleState.size === 'full' ? (
                <div style={{height: '30rem', width: '100%', position: 'relative'}}>
                    <Spinner {...{...exampleState}} />
                </div>
            ) : (
                <Spinner {...{...exampleState}} />
            )}
        </div>
    )
}

const controls = [
    {
        name: 'Size',
        id: 'size',
        type: 'union',
        values: [
            {
                name: 'Small (default)',
                id: 'small',
                default: true,
            },
            {
                name: 'Large',
                id: 'large',
            },
            {
                name: 'Full',
                id: 'full',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        size: 'small',
    }
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'Small',
        category: 'Spinner',
        component: () => <Spinner />
    },
    {
        name: 'Large',
        category: 'Spinner',
        component: () => <Spinner size="large" />
    },
    {
        name: 'Full screen',
        category: 'Spinner',
        component: () => (
            <div style={{border: '1px solid red', height: '500px', position: 'relative', width: '500px'}}>
                <Spinner size="full" />
            </div>
        )
    }
];

export {examples};
