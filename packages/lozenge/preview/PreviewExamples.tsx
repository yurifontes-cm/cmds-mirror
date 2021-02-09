import React, {Component, useState} from 'react';
import {Lozenge} from '../src';
import {staticExamples} from './StaticExamples';

const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Light',
                id: 'light',
                default: true,
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'Attributes',
        type: 'options',
        values: [
            {
                name: 'Uppercase (default)',
                id: 'isUppercase',
            },
            {
                name: 'Custom theme',
                id: 'customTheme',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'light',
        isUppercase: true,
        custombg: false,
    },
}


const InteractiveExample = ({controlState: exampleState}) => {

    const lozengeText = (appearance: string) => {
        let lozengeTxt = '';

        switch (appearance) {
            case 'dark':
                lozengeTxt = 'New tier';
                break;
            default:
                lozengeTxt = 'Developer';
        }

        return lozengeTxt;
    };


   const theme = exampleState.customTheme ? {
       backgroundColor: 'peachpuff',
       color: '#444',
   } : undefined;

    return (<Lozenge
        {...{
                isUppercase: exampleState.isUppercase,
                theme,
                ...exampleState,
            }}>
            {lozengeText(exampleState.appearance)}
        </Lozenge>);
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    ...staticExamples,
];

export {examples};
