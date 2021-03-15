import React, {useState, useEffect, useRef} from 'react';
import {BrowserSupport} from '../src';

const controls = [

    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Supported',
                id: 'hasSupport',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        hasSupport: false,
    },
}

const InteractiveExample = ({controlState: exampleState}) => {

    const {hasSupport} = exampleState;

    return (
        <div>
            <BrowserSupport featureTests={[hasSupport]} />
        </div>
    );
}


const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
        codeSample: ({controlState}) => `<MyComponents type="${controlState.type}" appearance="${controlState.appearance}" />`,
    }
];

export {examples};
