import React, {useState, useEffect, useRef} from 'react';
import {Snackbar} from '../src/index';
import {LoaderIcon} from '@cmds/icon';

const controls = [
    {
        name: 'Type',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Persistent',
                id: 'persistent',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Icon',
                id: 'hasIcon',
            },
            {
                name: 'Action',
                id: 'hasAction',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        hasAction: true,
        hasIcon: true,
        viewCategory: 'persistent',
    },
}

const InteractiveExample = ({controlState}) => {

    return (
        <Snackbar
            id="example"
            iconSlot={controlState.hasIcon && <LoaderIcon />}
            action={controlState.hasAction && {
                onClick: () => {},
                buttonText: 'Buy'
            }}
        >
            Eat me before I fucking disappear
        </Snackbar>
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
