import React, {Component, useState} from 'react';
import {Lozenge} from '../src';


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
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'light',
        isUppercase: true,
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


    return (<Lozenge
        {...{
                isUppercase: exampleState.isUppercase,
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
    {
        name: 'Default',
        component: () => <Lozenge>Default lozenge appearance</Lozenge>,
    },
    {
        name: 'Lozenge next to text',
        component: () => (
            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
                <div className="cmds-grid__item">Authenticate your sending domain</div>
                <div className="cmds-grid__item">
                    <Lozenge>Developer setting</Lozenge>
                </div>
            </div>
        ),
    },
    {
        name: 'Lozenge next to heading',
        component: () => (
            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-large cmds-grid--v-center">
                <div className="cmds-grid__item">
                    <h1 className="cmds-heading-headline--large">Authenticate your sending domain</h1>
                </div>
                <div className="cmds-grid__item">
                    <Lozenge>Developer setting</Lozenge>
                </div>
            </div>
        ),
    },
    {
        name: 'Lozenge dark appearance',
        component: () => (
            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-large cmds-grid--v-center">
                <div className="cmds-grid__item">
                    <h1 className="cmds-heading-headline--large">Authenticate your sending domain</h1>
                </div>
                <div className="cmds-grid__item">
                    <Lozenge appearance="dark">Developer setting</Lozenge>
                </div>
            </div>
        ),
    },
    {
        name: 'Lozenge lowercase',
        component: () => (
            <Lozenge isUppercase={false}>I am not uppercase</Lozenge>
        ),
    },
    {
        name: 'Lozenges in a row',
        component: () => (
            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-large">
                <div className="cmds-grid__item">
                    <Lozenge>Developer setting</Lozenge>
                </div>
                <div className="cmds-grid__item">
                    <Lozenge>Campaign Monitor</Lozenge>
                </div>
                <div className="cmds-grid__item">
                    <Lozenge>Email is not dead</Lozenge>
                </div>
                <div className="cmds-grid__item">
                    <Lozenge>Eat your greens</Lozenge>
                </div>
                <div className="cmds-grid__item">
                    <Lozenge>Australia Day</Lozenge>
                </div>
            </div>
        ),
    },
];

export {examples};
