import React, {useState, useEffect, useRef} from 'react';


const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Info (default)',
                id: 'info',
            },
            {
                name: 'Error',
                id: 'error',
            },
            {
                name: 'Caution',
                id: 'caution',
            },
            {
                name: 'Success',
                id: 'success',
            },
        ],
    },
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
                name: 'Simple',
                id: 'simple',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Dismissible',
                id: 'isDismissible',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'info',
        type: 'default',
        hasIcon: true,
        isDismissible: false,
    },
}

const InteractiveExample = ({controlState}) => {

    return (
        <div>
            This definitely works and uses the appearance {controlState.appearance}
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
