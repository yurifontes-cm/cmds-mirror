import React, {useState, useEffect, useRef} from 'react';
import {Avatar} from '../src/Avatar';

const controls = [
    {
        name: 'Size',
        id: 'size',
        type: 'union',
        values: [
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Base',
                id: 'base',
            },
            {
                name: 'Large',
                id: 'large',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        size: 'base',
    },
}

const InteractiveExample = ({controlState}) => {

    return (
        <div>
            <Avatar name="Georgie Cooke" avatarUrl="https://git.campmon.com/avatars/u/136" />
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
