import React, {Component} from 'react';
import {Spinner} from '../src';

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div className={`c-preview-spinner-${exampleState.theme}-theme`}>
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
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        size: 'small',
        theme: 'theme-none',
    }
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
        codeSample: ({controlState}) => {
            return `${controlState.size === 'full' ?
`<div style={{height: '30rem', width: '100%', position: 'relative'}}>
    <Spinner size="full" />
</div>` : `<Spinner size="${controlState.size}" />`}`
        },
    },
];

export {examples};
