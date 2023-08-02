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
            {
                name: 'Outline',
                id: 'outline',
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
            {
                name: 'Alongside text',
                id: 'isAlongsideText',
            },
            {
                name: 'Custom padding',
                id: 'hasCustomPadding',
            },
            {
                name: 'Custom line-height',
                id: 'hasCustomLineHeight',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'light',
        isUppercase: true,
        customTheme: false,
    },
}

const InteractiveExample = ({controlState: exampleState}) => {

    const lozengeText = (appearance: string) => {
        let lozengeTxt = '';

        switch (appearance) {
            case 'dark':
                lozengeTxt = 'New tier';
                break;
            case 'outline':
                lozengeTxt = 'New';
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

    const showLozengeWithText = (
        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
            <div>Authentication settings</div>
            <Lozenge
                {...{
                    isUppercase: exampleState.isUppercase,
                    theme,
                    ...exampleState,
                }}>
                {lozengeText(exampleState.appearance)}
            </Lozenge>
        </div>
    );

    const paddingStyle = exampleState.hasCustomPadding ? {'--cmds-interface-lozenge-padding': '0.25rem'} : {};
    const lineHeightStyle = exampleState.hasCustomLineHeight ? {'--cmds-interface-lozenge-line-height': '1'} : {}

    const style = {
        ...paddingStyle,
        ...lineHeightStyle,
    }
    const showLozenge = (
        <span style={style}>
        <Lozenge
            {...{
                isUppercase: exampleState.isUppercase,
                theme,
                ...exampleState,
            }}>
            {lozengeText(exampleState.appearance)}
        </Lozenge>
        </span>
    );

    return exampleState.isAlongsideText ? showLozengeWithText : showLozenge;
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
        codeSample: ({controlState}) => {
            const getLozengeText = {
                'dark': 'New tier',
                'light': 'Developer',
                'outline': 'New',
            }

            const getLozengeOutput = `<Lozenge ${!controlState.isUppercase ? `
    isUppercase={false}` : ''} ${controlState.customTheme ? `
    theme={{
       backgroundColor: 'peachpuff',
       color: '#444',
   }}` : ''}
>
    ${getLozengeText[controlState.appearance]}
</Lozenge>`;

            const getLozengeWithTextOutput = `<div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
    <div>Authentication settings</div>
        ${getLozengeOutput}
</div>`;

            return controlState.isAlongsideText ? getLozengeWithTextOutput : getLozengeOutput;
        }
    },
];

export {examples};
