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
            {
                name: 'Automatically disappears',
                id: 'isAutoDisappear',
            },
        ],
    },
    {
        name: 'Delay',
        id: 'delay',
        viewCategories: ['isAutoDisappear'],
        type: 'union',
        values: [
            {
                name: '1 second',
                id: '1',
            },
            {
                name: '3 seconds',
                id: '3',
            },
            {
                name: '10 seconds',
                id: '10',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        viewCategory: 'persistent',
    },
}

const InteractiveExample = ({controlState}) => {

    return (
        <Snackbar
            id="example"
            iconSlot={<LoaderIcon />}
            isAutoDisappear={controlState.viewCategory === 'isAutoDisappear' ? true : false}
            slideOutDelayInSeconds={controlState.delay}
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
