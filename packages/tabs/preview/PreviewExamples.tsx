import React, {Component} from 'react';
import {Tabs, Tab} from '../src';
import {staticExamples} from './StaticExamples';

const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Dark',
                id: 'dark',
            },
            {
                name: 'Bright',
                id: 'bright',
            },
            {
                name: 'Lozenge',
                id: 'lozenge',
            },
            {
                name: 'Lozenge unbordered',
                id: 'lozenge-unbordered',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Supplementary text',
                id: 'supplementaryText',
            },
            {
                name: 'No top spacing in Tab',
                id: 'noTopSpacing',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'Light (default)',
                id: 'light',
            },
            {
                name: 'Dark',
                id: 'theme-dark',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'dark',
        supplementaryText: false,
        noTopSpacing: false,
        theme: 'light',
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div style={{width: '100%'}}>
            <Tabs
                id="example-tabs"
                label="UI Services"
                onSelect={(index, tabId) => {
                    console.log('you selected number: ', index);
                    console.log('it has an id of: ', tabId);
                }}
                {...{
                    appearance: exampleState.appearance,
                    theme: exampleState.theme === 'theme-dark' ? 'dark' : exampleState.theme,
                }}>
                <Tab
                    topSpacing={exampleState.noTopSpacing ? 'none' : undefined}
                    id="example-ryan"
                    title="Ryan Yu"
                    supplementaryText={exampleState.supplementaryText && '2017'}>
                    Ryan likes basketball
                </Tab>
                <Tab
                    topSpacing={exampleState.noTopSpacing ? 'none' : undefined}
                    id="example-chris"
                    title="Chris Wright"
                    supplementaryText={exampleState.supplementaryText && '2015'}>
                    Chris likes avocado
                </Tab>
                <Tab
                    topSpacing={exampleState.noTopSpacing ? 'none' : undefined}
                    id="example-georgie"
                    title="Georgie Cooke"
                    supplementaryText={exampleState.supplementaryText && '2015'}>
                    Georgie likes blue
                </Tab>
            </Tabs>
        </div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    ...staticExamples,
];

export {examples};
