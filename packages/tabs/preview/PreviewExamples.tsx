import React, {Component, useState} from 'react';
import {Tabs, Tab, TabFilters} from '../src';

const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Default (fomerly Dark)',
                id: 'default',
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
            {
                name: 'Multiple sets of tabs',
                id: 'hasMultipleTabs',
            },
            {
                name: 'Dark mode test',
                id: 'darkModeTest',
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

const tabFiltersControls = [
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
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Dark mode test',
                id: 'darkModeTest',
            },
        ],
    },
];

const TabFiltersExample = ({controlState: exampleState}) => {
    const [someState, changeSomeState] = useState('georgie');
    const [manyState, changeManyState] = useState('georgie1');
    const tabs = [
        {
            label: 'Ryan Yu',
            supplementaryText: '2017',
            id: 'ryan',
        },
        {
            label: 'Chris Wright',
            supplementaryText: '2015',
            id: 'chris',
        },
        {
            label: 'Georgie Cooke',
            id: 'georgie',
            supplementaryText: '2015',
        },
    ];

    const manyTabs = [
        {
            label: 'Ryan Yu',
            supplementaryText: '2017',
            id: 'ryan1',
        },
        {
            label: 'Chris Wright',
            supplementaryText: '2015',
            id: 'chris1',
        },
        {
            label: 'Georgie Cooke',
            id: 'georgie1',
            supplementaryText: '2015',
        },
        {
            label: 'Sam Crome',
            supplementaryText: '2000',
            id: 'sam',
        },
        {
            label: 'Hello World',
            supplementaryText: '1999',
            id: 'hello',
        },
    ];

    const textTypes = {
        ryan: 'Ryan likes basketball',
        chris: 'Chris likes avocado',
        georgie: 'Georgie likes blue',
        ryan1: 'Ryan likes basketball',
        chris1: 'Chris likes avocado',
        georgie1: 'Georgie likes blue',
        sam: 'Sam likes food',
        hello: 'Hello world...',
    };

    return (
        <div className={exampleState.darkModeTest ? 'c-preview-dark-mode' : ''}>
            <div style={{marginBottom: '100px'}}>
                Hello, see <button style={{backgroundColor: 'lavender', borderRadius: '3px', padding: '8px 12px'}}>Test button</button>
            </div>
            <p>4 or less</p>
            <TabFilters
                id="heygeorgie"
                tabs={tabs}
                activeTabId={someState}
                onSelect={(selectedTabId) => {
                    changeSomeState(selectedTabId);
                }}>
                <div>{textTypes[someState]}</div>
            </TabFilters>
            <p>More than 4</p>
            <TabFilters
                id="heysam"
                tabs={manyTabs}
                activeTabId={manyState}
                onSelect={(selectedTabId) => {
                    changeManyState(selectedTabId);
                }}>
                <div>{textTypes[manyState]}</div>
            </TabFilters>
            <div style={{marginTop: '100px'}}>
                <button style={{backgroundColor: 'lavender', borderRadius: '3px', padding: '8px 12px'}}>rogue lil button</button>
            </div>
        </div>
    );
};

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'default',
        supplementaryText: false,
        noTopSpacing: false,
        activeTab: 'default',
    },
};

const tabFiltersControlSetup = {
    controls: tabFiltersControls,
    defaultState: {},
};

const InteractiveExample = ({controlState: exampleState}) => {
    const getActiveTab = {
        default: undefined,
        number: 1,
        id: 'example-georgie',
    };

    return (
        <div className={exampleState.darkModeTest ? 'c-preview-dark-mode' : ''} style={{width: '100%'}}>
            <p style={{marginBottom: '2rem'}}>Paragraph hello <a href="#">test link</a></p>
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
                }}>
                <Tab
                    topSpacing={exampleState.noTopSpacing ? 'none' : undefined}
                    id="example-ryan"
                    title="Ryan Yu"
                    supplementaryText={exampleState.supplementaryText && '2017'}>
                    Ryan likes basketball
                    {' '}<a href="#">Campaign Monitor</a>
                    <button>hi</button>
                </Tab>
                <Tab
                    topSpacing={exampleState.noTopSpacing ? 'none' : undefined}
                    id="example-chris"
                    title="Chris Wright"
                    supplementaryText={exampleState.supplementaryText && '2015'}>
                    Chris likes avocado
                    {' '}<a href="#">Campaign Monitor</a>
                    <button>hi</button>
                </Tab>
                <Tab
                    topSpacing={exampleState.noTopSpacing ? 'none' : undefined}
                    id="example-georgie"
                    title="Georgie Cooke"
                    supplementaryText={exampleState.supplementaryText && '2015'}>
                    Georgie likes blue
                    {' '}<a href="#">Campaign Monitor</a>
                    <button>hi</button>
                </Tab>
            </Tabs>
            {exampleState.hasMultipleTabs && (
                <div style={{marginTop: '100px'}}>
                    <Tabs
                        id="example-tabs-2"
                        label="Campaign Monitor"
                        onSelect={() => {}}
                        {...{
                            appearance: exampleState.appearance,
                        }}>
                        <Tab
                            topSpacing={exampleState.noTopSpacing ? 'none' : undefined}
                            id="example-1"
                            title="Tommy Truong">
                            Hello Tommy
                            {' '}<a href="#">Campaign Monitor</a>
                            <button>hi</button>
                        </Tab>
                        <Tab
                            topSpacing={exampleState.noTopSpacing ? 'none' : undefined}
                            id="example-2"
                            title="David van Laar Veth">
                            Hello David
                            {' '}<a href="#">Campaign Monitor</a>
                            <button>hi</button>
                        </Tab>
                    </Tabs>
                </div>
            )}
        </div>
    );
};

const examples = [
    {
        name: 'Default',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'TabFilters',
        component: TabFiltersExample,
        category: 'Interactive',
        controlSetup: tabFiltersControlSetup,
    },
];

export {examples};
