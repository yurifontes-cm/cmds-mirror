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
];

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'dark',
        supplementaryText: false,
        noTopSpacing: false,
    }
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
    {
        name: 'Default',
        component: () => (
            <Tabs
                label="UI Services"
                onSelect={(index, tabId) => {
                    console.log('clicked id: ', tabId);
                    console.log('tab number: ', index);
                }}>
                <Tab id="ryan" supplementaryText="2017" title="Ryan Yu">
                    Ryan likes basketball
                </Tab>
                <Tab id="chris" supplementaryText="2015" title="Chris Wright">
                    Chris likes avocado
                </Tab>
                <Tab id="georgie" supplementaryText="2015" title="Georgie Cooke">
                    Georgie likes orange
                </Tab>
            </Tabs>
        ),
    },
    {
        name: 'Bright',
        component: () => (
            <Tabs appearance="bright" label="UI Services">
                <Tab id="ryan" supplementaryText="2017" title="Ryan Yu">
                    Ryan likes basketball
                </Tab>
                <Tab id="chris" supplementaryText="2015" title="Chris Wright">
                    Chris likes avocado
                </Tab>
                <Tab id="georgie" supplementaryText="2015" title="Georgie Cooke">
                    Georgie likes orange
                </Tab>
            </Tabs>
        ),
    },
    {
        name: 'Lozenge',
        component: () => (
            <Tabs appearance="lozenge" label="List">
                <Tab id="active" supplementaryText="23" title="Active">
                    Active tab
                </Tab>
                <Tab id="unsubscribed" supplementaryText="4" title="Unsubscribed">
                    Unsubscribed tab
                </Tab>
                <Tab id="bounced" supplementaryText="1" title="Bounced">
                    Bounced tab
                </Tab>
                <Tab id="deleted" supplementaryText="6" title="Deleted">
                    Deleted tab
                </Tab>
            </Tabs>
        ),
    },
    {
        name: 'No supp text',
        component: () => (
            <Tabs label="UI Services">
                <Tab id="ryan" title="Ryan Yu">
                    Ryan likes basketball
                </Tab>
                <Tab id="chris" title="Chris Wright">
                    Chris likes avocado
                </Tab>
                <Tab id="georgie" title="Georgie Cooke">
                    Georgie likes orange
                </Tab>
            </Tabs>
        ),
    },
    {
        name: 'No supp text, bright',
        component: () => (
            <Tabs label="UI Services" appearance="bright">
                <Tab id="ryan" title="Ryan Yu">
                    Ryan likes basketball
                </Tab>
                <Tab id="chris" title="Chris Wright">
                    Chris likes avocado
                </Tab>
                <Tab id="georgie" title="Georgie Cooke">
                    Georgie likes orange
                </Tab>
            </Tabs>
        ),
    },
    {
        name: 'Active tab',
        component: () => (
            <Tabs label="UI Services" activeTab={1}>
                <Tab id="ryan" title="Ryan Yu">
                    Ryan likes basketball
                </Tab>
                <Tab id="chris" title="Chris Wright">
                    Chris likes avocado
                </Tab>
                <Tab id="georgie" title="Georgie Cooke">
                    Georgie likes orange
                </Tab>
            </Tabs>
        ),
    },
    {
        name: 'Active Tab with id',
        component: () => (
            <Tabs
                activeTab="georgie"
                label="UI Services"
                onSelect={(index, tabId) => {
                    console.log('clicked id: ', tabId);
                    console.log('tab number: ', index);
                }}>
                <Tab id="ryan" supplementaryText="2017" title="Ryan Yu">
                    Ryan likes basketball
                </Tab>
                <Tab id="chris" supplementaryText="2015" title="Chris Wright">
                    Chris likes avocado
                </Tab>
                <Tab id="georgie" supplementaryText="2015" title="Georgie Cooke">
                    Georgie likes orange
                </Tab>
            </Tabs>
        ),
    },
    {
        name: 'No top spacing',
        component: () => (
            <Tabs
                label="UI Services"
                onSelect={(index, tabId) => {
                    console.log('clicked id: ', tabId);
                    console.log('tab number: ', index);
                }}>
                <Tab topSpacing="none" id="ryan" supplementaryText="2017" title="Ryan Yu">
                    Ryan likes basketball
                </Tab>
                <Tab topSpacing="none" id="chris" supplementaryText="2015" title="Chris Wright">
                    Chris likes avocado
                </Tab>
                <Tab topSpacing="none" id="georgie" supplementaryText="2015" title="Georgie Cooke">
                    Georgie likes orange
                </Tab>
            </Tabs>
        ),
    },
];

export {examples};
