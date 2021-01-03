import React, {useState, Fragment} from 'react';
import {StatusBar} from '../src/StatusBar';


const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <StatusBar {...{level: exampleState.level}} />
    )
}

const controls = [
    {
        name: 'Level',
        id: 'level',
        type: 'union',
        values: [
            {
                name: '1',
                id: '1',
            },
            {
                name: '2',
                id: '2',
            },
            {
                name: '3',
                id: '3',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        level: '1',
    }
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
