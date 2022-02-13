import React, {Component} from 'react';
import {Tabs, Tab} from '../src';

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
        name: 'Active tab',
        id: 'activeTab',
        type: 'union',
        values: [
            {
                name: 'Default (undefined)',
                id: 'default',
            },
            {
                name: 'Using number: activeTab={1}',
                id: 'number',
            },
            {
                name: 'Using id: activeTab="example-georgie"',
                id: 'id',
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
        activeTab: 'default',
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    const getActiveTab = {
        'default': undefined,
        'number': 1,
        'id': 'example-georgie',
    }

    return (
        <div style={{width: '100%'}}>
            <Tabs
                id="example-tabs"
                label="UI Services"
                onSelect={(index, tabId) => {
                    console.log('you selected number: ', index);
                    console.log('it has an id of: ', tabId);
                }}
                activeTab={getActiveTab[exampleState.activeTab]}
                {...{
                    appearance: exampleState.appearance,
                }}
            >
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
                    supplementaryText={exampleState.supplementaryText && '2015'}
                >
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
        name: 'Default',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
];

export {examples};
