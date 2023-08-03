import React, {useState} from 'react';
import {Divider} from '../src';
import classNames from 'classnames';
import './Preview.css';

const controls = [
    {
        name: 'Spacing',
        id: 'spacing',
        type: 'union',
        values: [
            {
                name: 'Tiny',
                id: 'tiny',
            },
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Base',
                id: 'base',
            },
            {
                name: 'Medium',
                id: 'medium',
            },
            {
                name: 'Large',
                id: 'large',
            },
            {
                name: 'X-Large',
                id: 'x-large',
            },
            {
                name: 'XX-Large',
                id: 'xx-large',
            },
            {
                name: 'None (default)',
                id: 'none',
                default: true,
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Custom properties',
                id: 'hasCustomProps',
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
        spacing: 'none',
        theme: 'theme-none',
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div className={classNames({
            'c-preview': true,
            'c-preview--has-custom-properties': exampleState.hasCustomProps,
            [`c-preview-divider-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
            A divider appears below this paragraph.
            <Divider
                {...{
                    ...exampleState,
                }}
                spacing={exampleState.spacing}
            />
            It is used to separate content.
        </div>
    );
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
];

export {examples};
