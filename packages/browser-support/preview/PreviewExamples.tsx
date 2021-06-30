import React, {useState, useEffect, useRef} from 'react';
import {BrowserSupport} from '../src';

const controls = [

    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Supported (simulated)',
                id: 'hasSupport',
            },
            {
                id: 'hasCustomTests',
                name: 'Custom feature tests',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        hasSupport: false,
        hasCustomTests: false,
    },
}

const InteractiveExample = ({controlState: exampleState}) => {

    const {hasSupport, hasCustomTests} = exampleState;

    const tests = hasCustomTests ? [CSS.supports('aspect-ratio: 1'), CSS.supports('display: grid')] : [hasSupport]

    return (
        <div>
            <BrowserSupport featureTests={tests} />

            The banner won't show if your browser supports. We're simulating this with a boolean here.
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
    },
];

export {examples};
