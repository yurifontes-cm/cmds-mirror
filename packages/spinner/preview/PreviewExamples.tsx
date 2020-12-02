import React, {Component} from 'react';
import {Spinner} from '../src';

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div>w</div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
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
